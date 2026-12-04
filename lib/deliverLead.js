import { site } from '@/lib/site';

/*
 * Lead emails for the contact forms, the Zaha AI chat and voice calls.
 * Sent by SMTP to Brandzaha@gmail.com (or CONTACT_TO). On the live site the sender
 * is Brandzaha@gmail.com itself (smtp.gmail.com with a Google App Password), so the
 * email comes from your own account and never lands in Spam. A brandzaha.com
 * Hostinger mailbox also works.
 *
 * Server settings (shared/.env): SMTP_HOST (default smtp.hostinger.com), SMTP_USER,
 * SMTP_PASS; optional SMTP_PORT (default 465) and SMTP_FROM_NAME.
 * Without them no email is sent, but every lead still reaches BZFlow.
 * LEADS_DRY_RUN=1 logs the email instead of sending it (local testing).
 */

export const LEAD_INBOX = process.env.CONTACT_TO || site.contact.email || 'Brandzaha@gmail.com';

let transport;
async function getTransport() {
  if (!transport) {
    const { default: nodemailer } = await import('nodemailer');
    const port = Number(process.env.SMTP_PORT || 465);
    transport = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.hostinger.com',
      port,
      secure: port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      connectionTimeout: 15000,
      greetingTimeout: 10000,
      socketTimeout: 20000,
    });
  }
  return transport;
}

export async function deliverLead({ subject, body, replyTo }) {
  if (process.env.LEADS_DRY_RUN === '1') {
    console.log('[lead] DRY RUN', JSON.stringify({ subject, replyTo, body }));
    return;
  }
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
    throw new Error('Lead email not sent: set SMTP_USER and SMTP_PASS on the server');
  }
  try {
    const smtp = await getTransport();
    await smtp.sendMail({
      // From must be the mailbox itself, or SPF/DKIM alignment breaks and Gmail distrusts it.
      from: { name: process.env.SMTP_FROM_NAME || 'BrandZaha Website', address: process.env.SMTP_USER },
      to: LEAD_INBOX,
      subject,
      text: body,
      ...(replyTo ? { replyTo } : {}),
    });
  } catch (err) {
    transport = undefined; // reconnect next time (e.g. after a password change)
    throw new Error(`Lead email failed (SMTP): ${err?.message || err}`);
  }
}
