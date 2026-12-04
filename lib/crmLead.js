import { site } from '@/lib/site';

/*
 * Create a lead in BZFlow (Perfex CRM) through its Web-to-Lead form, exactly as if
 * someone filled the form in: load the form for its session cookie and CSRF token,
 * then post the fields with an AJAX header so Perfex answers in JSON.
 *
 * The form is set up in BZFlow → Setup → Leads → Web to Lead with the fields
 * Name, Email, Phone, Company and Description (only Name required, no reCAPTCHA).
 * Its link goes in site.crmLeadFormUrl, or BZFLOW_LEAD_FORM_URL on the server.
 */

const UA = 'BrandZaha-Website/1.0 (+https://brandzaha.com)';

const attr = (tag, name) => tag.match(new RegExp(`\\b${name}\\s*=\\s*["']([^"']*)["']`, 'i'))?.[1];

export async function sendToCrm({ name, email = '', phone = '', company = '', description = '' }) {
  const url = process.env.BZFLOW_LEAD_FORM_URL || site.crmLeadFormUrl;
  if (!url) return { skipped: true };

  const page = await fetch(url, { headers: { 'User-Agent': UA }, cache: 'no-store' });
  if (!page.ok) throw new Error(`CRM form returned ${page.status}`);
  const html = await page.text();
  const cookie = (page.headers.getSetCookie?.() || []).map((c) => c.split(';')[0]).join('; ');

  const form = new URLSearchParams();
  for (const [tag] of html.matchAll(/<input\b[^>]*>/gi)) {
    if ((attr(tag, 'type') || '').toLowerCase() !== 'hidden') continue;
    const field = attr(tag, 'name');
    if (field) form.set(field, attr(tag, 'value') || '');
  }
  form.set('name', name);
  if (email) form.set('email', email);
  if (phone) form.set('phonenumber', phone);
  if (company) form.set('company', company);
  form.set('description', description);

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'X-Requested-With': 'XMLHttpRequest',
      'User-Agent': UA,
      Referer: url,
      ...(cookie ? { Cookie: cookie } : {}),
    },
    body: form.toString(),
    cache: 'no-store',
  });
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch { /* Perfex answered with HTML */ }
  if (!res.ok || json?.success === false || json?.success === 'false') {
    throw new Error(`CRM rejected the lead (${res.status}): ${(json?.message || text).slice(0, 200)}`);
  }
  if (!json) console.warn('[crm] BZFlow answered with a page instead of JSON; check that the lead arrived:', text.slice(0, 120));
  return { ok: true };
}
