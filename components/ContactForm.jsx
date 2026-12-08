'use client';
import { useEffect, useState } from 'react';
import { site } from '@/lib/site';
import { COUNTRIES } from '@/lib/global';
import Link from 'next/link';
import Icon from './Icon';

export default function ContactForm({ variant = 'full', formName = 'Contact', pageUrl = '/contact', hidden = {} }) {
  const [status, setStatus] = useState({ msg: '', ok: null });
  const [busy, setBusy] = useState(false);
  // Links can preset the enquiry subject, e.g. /contact?subject=Zaha%20setup%20day
  const [subject, setSubject] = useState('');
  useEffect(() => {
    const s = new URLSearchParams(window.location.search).get('subject');
    if (s) setSubject(s.trim().slice(0, 80));
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setStatus({ msg: '', ok: null });
    const data = Object.fromEntries(new FormData(e.target).entries());
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });
      const json = await res.json();
      setStatus({ msg: json.message, ok: json.success });
      if (json.success) e.target.reset();
    } catch {
      setStatus({ msg: `Network error — please try again or email ${site.contact.email}.`, ok: false });
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="stack" onSubmit={onSubmit} noValidate toolname="send_enquiry" tooldescription="Send a project enquiry to the BrandZaha team. They reply within one business day.">
      <input type="hidden" name="form_name" value={subject || formName} />
      {subject && <p className="pill" style={{ color: 'var(--ink)' }}>Subject: <strong>{subject}</strong></p>}
      <input type="hidden" name="page_url" value={pageUrl} />
      {Object.entries(hidden).map(([k, v]) => <input key={k} type="hidden" name={k} value={v} />)}
      <div className="hp" aria-hidden="true"><label>Leave empty<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label></div>

      {variant === 'full' ? (
        <div className="form-grid">
          <div className="field"><label htmlFor="c-name">Name</label><input id="c-name" toolparamdescription="Visitor’s full name" name="name" type="text" required autoComplete="name" placeholder="Your name" /></div>
          <div className="field"><label htmlFor="c-email">Email</label><input id="c-email" toolparamdescription="Visitor’s email address" name="email" type="email" required autoComplete="email" placeholder="you@company.com" /></div>
          <div className="field"><label htmlFor="c-phone">Phone / WhatsApp</label><input id="c-phone" toolparamdescription="Phone or WhatsApp number with country code" name="phone" type="tel" required autoComplete="tel" placeholder="+971… / +1…" /></div>
          <div className="field"><label htmlFor="c-country">Country</label><select id="c-country" toolparamdescription="Visitor’s country" name="country"><option value="">Select…</option>{COUNTRIES.map((c) => <option key={c}>{c}</option>)}</select></div>
          <div className="field"><label htmlFor="c-type">Project type</label>
            <select id="c-type" toolparamdescription="Type of project" name="project_type"><option value="">Select…</option><option>Multi-AI agent system</option><option>CRO / conversion website</option><option>Meta ads</option><option>SEO, AEO, GEO &amp; SXO</option><option>Shopify store</option><option>Social media content</option><option>Brand manager</option><option>AI chatbot / Zaha AI / virtual try-on</option><option>White-label or dedicated developer</option><option>Something else</option></select>
          </div>
          <div className="field"><label htmlFor="c-budget">Budget range</label>
            <select id="c-budget" toolparamdescription="Budget range in US dollars" name="budget"><option value="">Select…</option><option>Under $2,000</option><option>$2,000 – $5,000</option><option>$5,000 – $15,000</option><option>$15,000+</option><option>Monthly plan</option></select>
          </div>
          <div className="field"><label htmlFor="c-timeline">Timeline</label>
            <select id="c-timeline" toolparamdescription="When the project should start" name="timeline"><option value="">Select…</option><option>ASAP</option><option>1–3 months</option><option>3–6 months</option><option>Just exploring</option></select>
          </div>
          <div className="field field--full"><label htmlFor="c-msg">Project details</label><textarea id="c-msg" toolparamdescription="What the visitor wants to build: goals, links, anything useful" name="message" required placeholder="What are you looking to build? Share goals, links, anything useful." /></div>
        </div>
      ) : (
        <>
          <div className="field"><label htmlFor="s-name">Name</label><input id="s-name" toolparamdescription="Visitor’s full name" name="name" type="text" required placeholder="Your name" /></div>
          <div className="field"><label htmlFor="s-email">Email</label><input id="s-email" toolparamdescription="Visitor’s email address" name="email" type="email" required placeholder="you@brand.com" /></div>
          <div className="field"><label htmlFor="s-phone">Phone / WhatsApp</label><input id="s-phone" toolparamdescription="Phone or WhatsApp number with country code" name="phone" type="tel" required autoComplete="tel" placeholder="+971… / +1…" /></div>
          <div className="field"><label htmlFor="s-msg">Your project</label><textarea id="s-msg" toolparamdescription="What the visitor needs" name="message" required placeholder="Tell us what you need." /></div>
        </>
      )}

      <button type="submit" className="btn" disabled={busy}><span className="btn__label">{busy ? 'Sending…' : 'Send message'}</span> {!busy && <span className="btn__arrow" aria-hidden="true">↗</span>}</button>
      <p className="form-legal">We use your details only to reply to your enquiry. See our <Link href="/privacy-policy">Privacy Policy</Link>.</p>
      {status.msg && <p className={`form-status ${status.ok ? 'is-ok' : 'is-err'}`} role="status" aria-live="polite">{status.msg}</p>}
    </form>
  );
}
