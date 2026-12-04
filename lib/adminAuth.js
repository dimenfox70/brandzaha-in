// Admin login for /admin. One password, ADMIN_PASSWORD in the server's shared/.env.
// A successful login sets a signed, httpOnly session cookie for 7 days. Changing the
// password signs everyone out (the signing key is derived from it).
import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';
import { site } from '@/lib/site';

export const COOKIE = 'bz_admin';
const MAX_AGE = 7 * 24 * 3600;

const password = () => (process.env.ADMIN_PASSWORD || '').trim().replace(/^["']|["']$/g, '');
export const adminConfigured = () => password().length >= 8;
const key = () => crypto.createHash('sha256').update(`bz-admin-session:${password()}`).digest();
const sign = (data) => crypto.createHmac('sha256', key()).update(data).digest('hex');
const same = (a, b) => {
  const x = crypto.createHash('sha256').update(String(a)).digest();
  const y = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(x, y);
};

export function checkPassword(input) {
  return adminConfigured() && same(input || '', password());
}

export function sessionValue() {
  const exp = Math.floor(Date.now() / 1000) + MAX_AGE;
  return `${exp}.${sign(String(exp))}`;
}
export const cookieOptions = { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict', path: '/', maxAge: MAX_AGE };

function validSession(value) {
  if (!adminConfigured() || !value) return false;
  const [exp, sig] = String(value).split('.');
  if (!exp || !sig || Number(exp) < Date.now() / 1000) return false;
  return same(sig, sign(exp));
}

// For server components (pages).
export function isAdmin() {
  return validSession(cookies().get(COOKIE)?.value);
}

// For API routes: returns an error response, or null when the request may go ahead.
// Changes must also come from this site (the cookie is SameSite=strict as well).
export function guard(req) {
  if (!validSession(req.cookies.get(COOKIE)?.value)) {
    return NextResponse.json({ error: 'Please log in again.' }, { status: 401 });
  }
  if (req.method !== 'GET') {
    const origin = req.headers.get('origin');
    if (origin) {
      const siteHost = new URL(site.domain).host;
      const allowed = [req.headers.get('host'), req.headers.get('x-forwarded-host'), siteHost, `www.${siteHost}`];
      let from = '';
      try { from = new URL(origin).host; } catch { /* bad origin */ }
      if (!allowed.includes(from)) return NextResponse.json({ error: 'Request blocked.' }, { status: 403 });
    }
  }
  return null;
}

// Simple in-memory limit on login attempts per IP.
const attempts = new Map();
export function loginLimited(ip) {
  const now = Date.now();
  const list = (attempts.get(ip) || []).filter((t) => t > now - 15 * 60 * 1000);
  attempts.set(ip, list);
  return list.length >= 8;
}
export function noteFailedLogin(ip) {
  attempts.set(ip, [...(attempts.get(ip) || []), Date.now()]);
}
