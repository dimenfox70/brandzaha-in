import crypto from 'node:crypto';
import { NextResponse } from 'next/server';
import { site } from '@/lib/site';
import { sendToCrm } from '@/lib/crmLead';
import { leadText, waNumber } from '@/lib/leadFormat';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

/*
 * ElevenLabs post-call webhook for the "Talk to Zaha" voice agent.
 * After each call ElevenLabs posts the call's analysis here; leads (a name and a
 * WhatsApp number) are created in BZFlow only — no email, by choice.
 * Only the extracted details and the summary are used, never the transcript.
 *
 * Signature: header ElevenLabs-Signature "t=<unix>,v0=<hex HMAC-SHA256 of `${t}.${rawBody}`>",
 * keyed with the webhook's secret (ELEVENLABS_WEBHOOK_SECRET on the server).
 */

const TOLERANCE_MS = 30 * 60 * 1000;
const seen = new Map(); // conversation_id -> time, so ElevenLabs' retries don't create duplicates

function verify(rawBody, header, secret) {
  if (!header || !secret) return false;
  const parts = Object.fromEntries(header.split(',').map((p) => [p.slice(0, p.indexOf('=')), p.slice(p.indexOf('=') + 1)]));
  const t = Number(parts.t);
  if (!t || !parts.v0 || Math.abs(Date.now() - t * 1000) > TOLERANCE_MS) return false;
  const expected = crypto.createHmac('sha256', secret).update(`${parts.t}.${rawBody}`).digest('hex');
  const a = Buffer.from(parts.v0);
  const b = Buffer.from(expected);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

const value = (results, key) => {
  const v = results?.[key]?.value;
  return v === null || v === undefined ? '' : String(v).trim().slice(0, 400);
};

export async function POST(req) {
  const rawBody = await req.text();
  // Trim: a secret pasted with a stray space or newline would never match.
  const secret = (process.env.ELEVENLABS_WEBHOOK_SECRET || '').trim().replace(/^["']|["']$/g, '');
  if (!verify(rawBody, req.headers.get('elevenlabs-signature'), secret)) {
    console.warn(`[voice-lead] rejected: ${secret ? 'signature does not match the secret (or is too old)' : 'ELEVENLABS_WEBHOOK_SECRET is not set'}`);
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  let event;
  try { event = JSON.parse(rawBody); } catch { return NextResponse.json({ error: 'Bad JSON' }, { status: 400 }); }
  const data = event?.data || {};
  if (event?.type !== 'post_call_transcription' || data.agent_id !== site.voiceAgentId) {
    return NextResponse.json({ received: true, ignored: true });
  }

  const id = data.conversation_id || '';
  const now = Date.now();
  for (const [k, at] of seen) if (now - at > 24 * 3600 * 1000) seen.delete(k);
  if (id && seen.has(id)) return NextResponse.json({ received: true, duplicate: true });

  const results = data.analysis?.data_collection_results || {};
  const lead = {
    name: value(results, 'visitor_name'),
    whatsapp: value(results, 'whatsapp_number'),
    requirement: value(results, 'requirement'),
    business: value(results, 'business'),
    references: value(results, 'references'),
    budget: value(results, 'budget'),
    timeline: value(results, 'timeline'),
  };
  // Without a number we can't reach the caller, so it isn't a lead (the call stays in ElevenLabs).
  if (!waNumber(lead.whatsapp)) {
    if (id) seen.set(id, now);
    console.log(`[voice-lead] call ${id}: no WhatsApp number, not a lead`);
    return NextResponse.json({ received: true, lead: false });
  }

  const summary = (data.analysis?.transcript_summary || '').trim().slice(0, 1200);
  const text = leadText(lead, { channel: 'Zaha voice call (brandzaha.com)', summary });
  const name = lead.name || 'Voice caller';
  try {
    const crm = await sendToCrm({ name, phone: lead.whatsapp, company: lead.business, description: text });
    console.log(`[voice-lead] call ${id}: lead saved (BZFlow ${crm?.ok ? 'created' : 'not configured'})`);
  } catch (err) {
    // The call and its details stay in ElevenLabs → Conversations if BZFlow is down.
    console.error(`[voice-lead] call ${id}: BZFlow FAILED:`, err?.message);
  }
  if (id) seen.set(id, now);
  return NextResponse.json({ received: true, lead: true });
}
