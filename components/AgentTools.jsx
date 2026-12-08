'use client';
import { useEffect } from 'react';
import { site } from '@/lib/site';
import { servicePages } from '@/lib/servicePages';
import { homeFaq, markets, about } from '@/lib/global';

// WebMCP (navigator.modelContext): lets an AI agent in the visitor's browser look up
// BrandZaha's services, answers and contact details, and send an enquiry after the visitor
// confirms. Does nothing in browsers without WebMCP.
const text = (data) => ({ content: [{ type: 'text', text: typeof data === 'string' ? data : JSON.stringify(data) }] });
const FAQ = [[about.q, about.a], ...homeFaq, ...Object.values(markets).flatMap((m) => m.faq)];

const TOOLS = [
  {
    name: 'list_services',
    description: 'List BrandZaha services (multi-AI agent systems, CRO websites, Meta ads, SEO/AEO/GEO/SXO, Shopify, social media, brand managers, AI chatbots) with what each includes.',
    inputSchema: { type: 'object', properties: { query: { type: 'string', description: 'Optional words to match, e.g. "shopify"' } } },
    annotations: { readOnlyHint: true },
    execute: ({ query = '' } = {}) => {
      const q = query.toLowerCase();
      const list = servicePages.filter((s) => !q || `${s.title} ${s.intro} ${s.items.join(' ')}`.toLowerCase().includes(q));
      return text(list.map((s) => ({ name: s.title, summary: s.intro, includes: s.items, url: `${site.domain}/services#${s.slug}` })));
    },
  },
  {
    name: 'search_faq',
    description: 'Search BrandZaha’s frequently asked questions (pricing, working hours for UAE and US clients, white-label, support) and return the best matching answers.',
    inputSchema: { type: 'object', properties: { query: { type: 'string', description: 'The visitor’s question' } }, required: ['query'] },
    annotations: { readOnlyHint: true },
    execute: ({ query = '' }) => {
      const words = query.toLowerCase().split(/\W+/).filter((w) => w.length > 2);
      const scored = FAQ.map(([q, a]) => ({ q, a, s: words.filter((w) => `${q} ${a}`.toLowerCase().includes(w)).length })).sort((x, y) => y.s - x.s);
      return text(scored.slice(0, 3).map(({ q, a }) => ({ question: q, answer: a })));
    },
  },
  {
    name: 'get_contact_info',
    description: 'Get BrandZaha’s email, WhatsApp link and working hours (India and UAE time).',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
    execute: () => text({ email: site.contact.email, whatsapp: `https://wa.me/${site.contact.phoneRaw}`, hours: `${site.contact.hours} India time (8:30 AM – 5:30 PM UAE time)`, book: `${site.domain}/contact` }),
  },
  {
    name: 'send_enquiry',
    description: 'Send a project enquiry to the BrandZaha team on the visitor’s behalf. The visitor is asked to confirm first. BrandZaha replies within one business day.',
    inputSchema: {
      type: 'object',
      properties: {
        name: { type: 'string', description: 'Visitor’s name' },
        email: { type: 'string', description: 'Visitor’s email' },
        phone: { type: 'string', description: 'Phone or WhatsApp number with country code' },
        country: { type: 'string', description: 'Visitor’s country' },
        message: { type: 'string', description: 'What the visitor wants to build, goals, budget or timeline' },
      },
      required: ['name', 'email', 'phone', 'message'],
    },
    execute: async ({ name, email, phone, country = '', message }) => {
      // eslint-disable-next-line no-alert
      if (!window.confirm(`Send this enquiry to BrandZaha?\n\n${name} · ${email} · ${phone}\n\n${message}`)) return text('The visitor chose not to send it.');
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, country, message, form_name: 'AI agent (WebMCP)', page_url: window.location.pathname }),
      });
      return text(await res.json());
    },
  },
];

export default function AgentTools() {
  useEffect(() => {
    const mc = typeof navigator !== 'undefined' ? navigator.modelContext : null;
    if (!mc) return undefined;
    const handles = [];
    try {
      if (typeof mc.registerTool === 'function') TOOLS.forEach((t) => handles.push(mc.registerTool(t)));
      else if (typeof mc.provideContext === 'function') mc.provideContext({ tools: TOOLS });
    } catch { /* a different WebMCP build: ignore */ }
    return () => {
      handles.forEach((h) => { try { h?.unregister?.(); } catch { /* ignore */ } });
      try { TOOLS.forEach((t) => mc.unregisterTool?.(t.name)); } catch { /* ignore */ }
    };
  }, []);
  return null;
}
