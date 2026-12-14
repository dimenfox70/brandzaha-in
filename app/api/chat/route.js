import { NextResponse } from 'next/server';
import Anthropic from '@anthropic-ai/sdk';
import { getProjects } from '@/lib/content';
import { deliverLead } from '@/lib/deliverLead';
import { sendToCrm } from '@/lib/crmLead';
import { leadText } from '@/lib/leadFormat';

export const runtime = 'nodejs';

/*
 * Zaha AI — chat endpoint.
 *
 * With ANTHROPIC_API_KEY set (on the server: /var/www/brandzaha-site/shared/.env,
 * then `systemctl restart brandzaha`), replies come from Claude. CLAUDE_MODEL
 * overrides the model (default claude-opus-5-5). Without a key, when a visitor
 * sends too many messages, or if a call fails, the rule-based demo brain below answers.
 */

const KB = {
  greeting: "Hey there! 👋 I'm Zaha, BrandZaha's AI assistant. I can tell you about our work, services, e-commerce builds, pricing, or IT training. What are you working on?",
  services:
    "We're an AI-powered solutions company for D2C brands, fintech companies and small businesses. We do: AI agents, chatbots & automation, custom software (ERP/CRM), Web & app development (React/Next.js), E-commerce (Shopify, WooCommerce, headless Next.js), Branding & graphic design, Digital marketing & SEO, AI chatbots & automation, and custom software (ERP/CRM/HRM). Which one fits your goal?",
  ecommerce:
    "For online stores we build on three platforms: 🛍️ Shopify / Shopify Plus (fastest to launch), 🧩 WooCommerce (full ownership on WordPress), and ⚡ custom headless Next.js (fastest, fully bespoke). Not sure which? Tell me what you sell and I'll suggest one. See /ecommerce for details.",
  pricing:
    "Pricing depends on scope, and we quote each project in USD or AED. The best next step is a free call — share your goal at /contact or WhatsApp +91-6376509220 and we'll scope it honestly.",
  training:
    "Our IT Training & Internship runs 1, 3 and 6-month tracks: Web Design & Development, Digital Marketing & SEO, AI Tools & Automation, and Graphic Design. It's hands-on with real projects, a portfolio, and placement support. Want the enquiry link?",
  work:
    "Our brands include The Cap Stack (AI capital intelligence, design by BrandZaha), VRO (India’s first curated marketplace for men), Mesooyum (sauces), House of Serene (luxury home decor, Dubai), Dras (ice & spring water), Visionista (eyewear), Bulachey (streetwear), Zenith Home and Property Baapu (real estate), Travel Days Rajasthan (heritage tours), Ritek Industries (industrial enclosures) and Ekli Jaipur (artisan fashion). See them all, with live-site previews, at /work.",
  products:
    "We also build our own products: Zaha AI (an AI shopping assistant for Shopify with virtual try-on), BZ Flow (ERP & CRM), a Virtual Try-On app with live camera try-on, a Conversion Chatbot for online stores, and BZ TryPost (social media scheduler). Want details on any?",
  ai:
    "Yes! We build AI chatbots and voice agents (like me), plus workflow automations — trained on your content to answer questions and capture leads 24/7. This very assistant is one of our own builds.",
  contact:
    "You can reach the team at 📧 Brandzaha@gmail.com, 📞 +91-6376509220 (also WhatsApp), or the form at /contact. Studio hours: Mon–Sat, 10am–7pm, Jaipur.",
  location: "We're based in Jaipur, Rajasthan — 606 C, 7th Floor, Gordhan Sky, Jhotwara. We work with clients across India and beyond.",
  thanks: "Anytime! 🙌 If you'd like, tell me a bit about your project and I'll point you the right way — or reach the team at /contact.",
  fallback:
    "Good question! I can help with our services, e-commerce, pricing, portfolio, AI, IT training or contact details. Could you tell me a little more — or reach the team directly at Brandzaha@gmail.com?",
};

function demoReply(message) {
  const t = message.toLowerCase();
  // Match at the start of a word, so "hi" doesn't fire on "which" (phrases match anywhere).
  const has = (...w) => w.some((x) => (/[^a-z]/.test(x) ? t.includes(x) : new RegExp(`\\b${x}`).test(t)));
  if (has('hi', 'hello', 'hey', 'namaste', 'howdy')) return KB.greeting;
  if (has('price', 'pricing', 'cost', 'quote', 'budget', 'charge', 'rate')) return KB.pricing;
  if (has('ecommerce', 'e-commerce', 'shopify', 'woocommerce', 'store', 'headless', 'checkout')) return KB.ecommerce;
  if (has('training', 'intern', 'course', 'learn', 'placement')) return KB.training;
  if (has('portfolio', 'work', 'case study', 'projects', 'clients', 'booklet')) return KB.work;
  if (has('product', 'ready', 'crm', 'erp', 'lms', 'zaha')) return KB.products;
  if (has('ai', 'chatbot', 'voice', 'automation', 'agent', 'bot')) return KB.ai;
  if (has('contact', 'email', 'phone', 'call', 'whatsapp', 'reach', 'talk')) return KB.contact;
  if (has('where', 'location', 'address', 'jaipur', 'office')) return KB.location;
  if (has('service', 'do you', 'what do', 'offer', 'help', 'build', 'make')) return KB.services;
  if (has('thank', 'thanks', 'great', 'cool', 'awesome')) return KB.thanks;
  return KB.fallback;
}

// Live client list for the prompt, straight from the portfolio data.
const brandList = () => getProjects()
  .filter((p) => p.liveUrl && !p.liveUrl.includes('brandzaha.com'))
  .map((p) => `${p.title} (${p.tag || p.industry})`)
  .join('; ');

const systemPrompt = () => `You are Zaha, the assistant on brandzaha.in, BrandZaha's global site for clients in the UAE, the US and worldwide. BrandZaha is an AI-powered solutions company with its studio in Jaipur, India, for D2C brands, fintech companies, growing businesses and small businesses (AI agents, chatbots, automation, Shopify stores, websites and marketing; branding and design too). Chat like a friendly person on WhatsApp and help visitors turn their idea into a clear brief for the team.

How to write:
- One or two short sentences (under 40 words), usually ending with one question. No lists, headings or long explanations unless the visitor asks for detail.
- Ask one thing at a time, and never re-ask something they already told you.
- Reply in the visitor's language (most visitors here write in English). Warm and confident, not pushy. Plain text only.

What to find out, in roughly this order:
1. What they want to build or improve (Shopify store, website, app, branding, social media, ads, SEO, AI chatbot, white-label work for an agency, or a dedicated developer).
2. Their business, which country they are in, and any reference sites, brands or examples they like.
3. Their budget. Offer ranges in US dollars: under $2,000, $2,000–5,000, $5,000–15,000, above $15,000, or a monthly plan.
4. When they want it live.
5. Their name and WhatsApp number.
As soon as you have their name, WhatsApp number and what they need, call save_lead with everything you know. Then thank them by name and say the team will message them on WhatsApp shortly.

If they just have a question, answer it in a line or two, then steer back with one question. On pricing, don't give figures: every project is quoted on its scope after the brief, in USD or AED. Don't invent client results, numbers or services.

About BrandZaha: multi-AI agent systems, CRO and conversion websites, Meta ads, SEO with AEO, GEO and SXO, brand managers, websites and web apps (React/Next.js), e-commerce (Shopify, WooCommerce, headless Next.js), branding and design, digital marketing, SEO and social media content, AI chatbots and automation, mobile apps, white-label development for agencies, and dedicated developers on monthly plans. Hours: Monday to Saturday, 10 AM–7 PM India time (8:30 AM–5:30 PM UAE time).
Clients and case studies: ${brandList()}. Portfolio: https://brandzaha.com/work. Contact: +91-6376509220 (WhatsApp), Brandzaha@gmail.com.`;

const LEAD_SAVED_NOTE = `\n\nThis visitor's details are already saved and the team will reach them on WhatsApp. Keep helping briefly; don't ask for their details again.`;

const LEAD_TOOL = {
  name: 'save_lead',
  description: "Save the visitor as a lead and send it to the BrandZaha team. Call it once you know their name, WhatsApp number and what they want built. Use an empty string for anything they haven't told you.",
  strict: true,
  input_schema: {
    type: 'object',
    properties: {
      name: { type: 'string', description: "Visitor's name" },
      whatsapp: { type: 'string', description: 'WhatsApp number as given, with country code if they gave one' },
      requirement: { type: 'string', description: 'What they want built or improved, in a sentence or two' },
      business: { type: 'string', description: 'Their business or brand' },
      references: { type: 'string', description: 'Reference sites, brands or examples they like' },
      budget: { type: 'string', description: 'Budget range' },
      timeline: { type: 'string', description: 'When they want it live' },
    },
    required: ['name', 'whatsapp', 'requirement', 'business', 'references', 'budget', 'timeline'],
    additionalProperties: false,
  },
};

const LEAD_FIELDS = ['name', 'whatsapp', 'requirement', 'business', 'references', 'budget', 'timeline'];

function cleanLead(input) {
  const lead = {};
  for (const k of LEAD_FIELDS) lead[k] = typeof input?.[k] === 'string' ? input[k].trim().slice(0, 400) : '';
  return lead;
}

async function saveLead(lead) {
  const digits = lead.whatsapp.replace(/\D/g, '');
  if (lead.name.length < 2 || digits.length < 8 || digits.length > 15 || !lead.requirement) {
    return { ok: false, text: 'Not saved: a name, a valid WhatsApp number and the requirement are all needed. Ask for whatever is missing.' };
  }
  const text = leadText(lead, { channel: 'Zaha AI chat (brandzaha.in)' });
  const [mail, crm] = await Promise.allSettled([
    deliverLead({
      subject: `[BrandZaha Lead] Website chat — ${lead.name}`,
      body: `New lead from the Zaha AI chat on brandzaha.in\n\n${text}`,
    }),
    sendToCrm({ name: lead.name, phone: lead.whatsapp, company: lead.business, description: text }),
  ]);
  if (mail.status === 'rejected') console.error('[chat] lead email failed:', mail.reason?.message);
  if (crm.status === 'rejected') console.error('[chat] CRM lead failed:', crm.reason?.message);
  const crmOk = crm.status === 'fulfilled' && crm.value?.ok;
  return mail.status === 'fulfilled' || crmOk
    ? { ok: true, text: 'Saved and sent to the team.' }
    : { ok: true, text: 'Saved. The visitor can also send their details with the WhatsApp button shown under your reply.' };
}

const MODEL = process.env.CLAUDE_MODEL || 'claude-opus-5-5';
// Models that take server-side refusal fallbacks (the API re-runs a declined request on another model).
const FALLBACK_MODELS = ['claude-opus-5-5', 'claude-opus-5', 'claude-sonnet-5-5', 'claude-fable-5-2', 'claude-fable-5-1'];
const MAX_CHARS = 1500;

let client;
const getClient = () => (client ||= new Anthropic({ timeout: 30_000, maxRetries: 1 }));

// The widget sends the recent transcript (its greeting first, the new message last).
function toMessages(message, history) {
  const msgs = [];
  for (const m of Array.isArray(history) ? history.slice(-16) : []) {
    const text = typeof m?.text === 'string' ? m.text.slice(0, MAX_CHARS).trim() : '';
    if (!text) continue;
    const role = m.role === 'user' ? 'user' : 'assistant';
    if (!msgs.length && role !== 'user') continue; // the conversation must open with the visitor
    msgs.push({ role, content: text });
  }
  const last = msgs[msgs.length - 1];
  if (!last || last.role !== 'user' || last.content !== message) msgs.push({ role: 'user', content: message });
  return msgs;
}

async function claudeReply(message, history, leadSaved) {
  if (!process.env.ANTHROPIC_API_KEY) return null;
  const messages = toMessages(message, history);
  const base = {
    model: MODEL,
    max_tokens: 16000,
    output_config: { effort: 'low' }, // quick, conversational replies
    system: leadSaved ? systemPrompt() + LEAD_SAVED_NOTE : systemPrompt(),
    ...(leadSaved ? {} : { tools: [LEAD_TOOL] }),
  };
  const create = (msgs) => (FALLBACK_MODELS.includes(MODEL)
    ? getClient().beta.messages.create({ ...base, messages: msgs, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' })
    : getClient().messages.create({ ...base, messages: msgs }));

  let lead = null;
  const convo = [...messages];
  for (let turn = 0; turn < 3; turn++) {
    const response = await create(convo);
    if (response.stop_reason === 'refusal') return null;
    if (response.stop_reason !== 'tool_use') {
      const text = response.content.filter((b) => b.type === 'text').map((b) => b.text).join('').trim();
      return text ? { reply: text, lead } : null;
    }
    // Run the tool calls, then let Claude write its reply. Pass the content back unchanged (it carries thinking blocks).
    convo.push({ role: 'assistant', content: response.content });
    const results = [];
    for (const block of response.content) {
      if (block.type !== 'tool_use') continue;
      if (block.name !== 'save_lead') {
        results.push({ type: 'tool_result', tool_use_id: block.id, content: 'Unknown tool.', is_error: true });
        continue;
      }
      const candidate = cleanLead(block.input);
      const saved = await saveLead(candidate);
      if (saved.ok) lead = candidate;
      results.push({ type: 'tool_result', tool_use_id: block.id, content: saved.text, ...(saved.ok ? {} : { is_error: true }) });
    }
    convo.push({ role: 'user', content: results });
  }
  return lead ? { reply: `Thanks ${lead.name}! Our team will message you on WhatsApp shortly.`, lead } : null;
}

// At most 20 Claude replies per visitor every 10 minutes; past that the demo brain answers.
const hits = new Map();
function limited(ip) {
  const now = Date.now();
  const arr = (hits.get(ip) || []).filter((t) => t > now - 600000);
  arr.push(now);
  hits.set(ip, arr);
  if (hits.size > 5000) hits.clear();
  return arr.length > 20;
}

export async function POST(req) {
  try {
    const body = await req.json();
    const message = typeof body?.message === 'string' ? body.message.slice(0, MAX_CHARS).trim() : '';
    if (!message) return NextResponse.json({ reply: KB.fallback });
    let reply = null;
    let lead = null;
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'local';
    if (!limited(ip)) {
      try {
        const out = await claudeReply(message, body?.history, body?.leadSaved === true);
        if (out) ({ reply, lead } = out);
      } catch (err) {
        if (err instanceof Anthropic.AuthenticationError) console.error('[chat] Claude: ANTHROPIC_API_KEY was rejected');
        else if (err instanceof Anthropic.RateLimitError) console.error('[chat] Claude: rate limited');
        else if (err instanceof Anthropic.APIError) console.error(`[chat] Claude API error ${err.status ?? '(connection)'}: ${err.message}`);
        else console.error('[chat] Claude call failed:', err?.message);
      }
    }
    if (!reply) reply = demoReply(message);
    return NextResponse.json(lead ? { reply, lead } : { reply });
  } catch (err) {
    console.error('[chat] request failed:', err);
    return NextResponse.json({ reply: KB.fallback }, { status: 200 });
  }
}
