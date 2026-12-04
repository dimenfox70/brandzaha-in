import { NextResponse } from 'next/server';
import { deliverLead, LEAD_INBOX } from '@/lib/deliverLead';
import { sendToCrm } from '@/lib/crmLead';
import { leadText } from '@/lib/leadFormat';

export const runtime = 'nodejs';

/*
 * Contact / lead form handler. All website forms POST here.
 * Each enquiry is emailed to Brandzaha@gmail.com by SMTP (lib/deliverLead.js)
 * and created as a lead in BZFlow (lib/crmLead.js), with the same text in both.
 */

const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => t > now - 600000);
  arr.push(now);
  hits.set(ip, arr);
  return arr.length > 5;
}

export async function POST(req) {
  try {
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0] || 'local';
    if (limited(ip)) return NextResponse.json({ success: false, message: 'Too many messages — try again shortly.' }, { status: 429 });

    const data = await req.json();
    if (data.website) return NextResponse.json({ success: true, message: 'Thanks — we’ll be in touch.' }); // honeypot

    const name = String(data.name || '').trim().slice(0, 120);
    const email = String(data.email || '').trim().slice(0, 160);
    const message = String(data.message || '').trim().slice(0, 5000);
    if (name.length < 2) return NextResponse.json({ success: false, message: 'Please enter your name.' });
    // The /grow form asks for WhatsApp first; email is optional there.
    const emailOptional = String(data.form_name || '').startsWith('Grow') && !email;
    if (!emailOptional && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return NextResponse.json({ success: false, message: 'Please enter a valid email address.' });
    const phoneDigits = String(data.phone || '').replace(/\D/g, '').length;
    if (phoneDigits < 8 || phoneDigits > 15) return NextResponse.json({ success: false, message: 'Please enter your phone / WhatsApp number so we can reach you.' });
    if (!message) return NextResponse.json({ success: false, message: 'Please add a short message.' });

    const form = String(data.form_name || 'Website').slice(0, 80);
    const phone = String(data.phone || '').slice(0, 40);
    const lead = {
      name,
      whatsapp: phone,
      email,
      requirement: [data.project_type, data.service].filter(Boolean).join(' · ').slice(0, 200),
      business: String(data.company || '').slice(0, 120),
      budget: String(data.budget || '').slice(0, 80),
      timeline: String(data.timeline || '').slice(0, 80),
    };
    const extra = [['Country', data.country], ['Platform', data.platform], ['Duration', data.duration], ['Site', 'brandzaha.in'], ['Page', data.page_url]]
      .filter(([, v]) => v)
      .map(([label, v]) => `${label}: ${String(v).slice(0, 200)}`)
      .join('\n');
    const text = `${leadText(lead, { channel: `Website form: ${form}` })}\n\nMessage:\n${message}${extra ? `\n\n${extra}` : ''}`;

    const [mail, crm] = await Promise.allSettled([
      deliverLead({ subject: `[BrandZaha Lead] ${form} — ${name}`, body: `New enquiry from brandzaha.com\n\n${text}`, replyTo: email || undefined }),
      sendToCrm({ name, email, phone, company: lead.business, description: text }),
    ]);
    if (mail.status === 'rejected') console.error('[contact] lead email failed:', mail.reason?.message);
    if (crm.status === 'rejected') console.error('[contact] CRM lead failed:', crm.reason?.message);
    const crmOk = crm.status === 'fulfilled' && crm.value?.ok;
    if (mail.status === 'rejected' && !crmOk) throw mail.reason; // lost everywhere: show the error
    return NextResponse.json({ success: true, message: `Thank you, ${name}! We’ll be in touch within one business day.` });
  } catch {
    return NextResponse.json({ success: false, message: `Something went wrong — please email ${LEAD_INBOX}.` }, { status: 500 });
  }
}
