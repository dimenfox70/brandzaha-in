// Shared lead formatting for emails and the CRM: only the important details.

// Digits for wa.me: 10-digit Indian numbers (or 0-prefixed) get the 91 country code.
export function waNumber(phone = '') {
  let d = String(phone).replace(/\D/g, '');
  if (d.length === 11 && d.startsWith('0')) d = d.slice(1);
  if (d.length === 10) d = `91${d}`;
  return d.length >= 8 && d.length <= 15 ? d : '';
}

export const waLink = (phone) => (waNumber(phone) ? `https://wa.me/${waNumber(phone)}` : '');

const FIELDS = [
  ['name', 'Name'],
  ['whatsapp', 'WhatsApp'],
  ['email', 'Email'],
  ['requirement', 'Need'],
  ['business', 'Business'],
  ['references', 'References'],
  ['budget', 'Budget'],
  ['timeline', 'Timeline'],
];

// "Name: …\nWhatsApp: …" for the fields that have a value.
export function leadLines(lead) {
  return FIELDS.filter(([k]) => lead[k]).map(([k, label]) => `${label}: ${lead[k]}`).join('\n');
}

// Plain-text body used for both the email and the CRM lead description.
export function leadText(lead, { channel, summary } = {}) {
  const parts = [`Source: ${channel}`, leadLines(lead)];
  if (summary) parts.push(`Summary: ${summary}`);
  const wa = waLink(lead.whatsapp);
  if (wa) parts.push(`WhatsApp this lead: ${wa}`);
  return parts.join('\n\n');
}
