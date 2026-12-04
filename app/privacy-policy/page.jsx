import Link from 'next/link';
import { site } from '@/lib/site';
import Reveal from '@/components/Reveal';
import SplitText from '@/components/SplitText';
import Breadcrumbs from '@/components/Breadcrumbs';

const UPDATED = '25 November 2026';
const c = site.contact;

export const metadata = {
  title: 'Privacy Policy',
  description: 'How BrandZaha collects, uses, shares and protects your personal data on brandzaha.com, and how to access, correct or delete it.',
  alternates: { canonical: 'https://brandzaha.com/privacy-policy' },
};

export default function PrivacyPolicy() {
  return (
    <main id="main">
      <Breadcrumbs visible={false} items={[{ name: 'Privacy Policy', path: '/privacy-policy' }]} />
      <section className="page-head wrap">
        <p className="eyebrow"><Reveal as="span">Legal</Reveal></p>
        <h1 className="page-head__title"><SplitText hero text="Privacy" />{' '}<br /><span className="text-accent"><SplitText hero text="policy." /></span></h1>
        <Reveal as="p" className="page-head__lead lead" delay={0.15}>What we collect on brandzaha.com, why, who we share it with, and how you can access, correct or delete it.</Reveal>
        <p className="dim mt-1">Last updated: {UPDATED}</p>
      </section>

      <section className="section wrap" style={{ paddingTop: 'clamp(2rem, 4vw, 3rem)' }}>
        <div className="prose prose--legal">
          <h2>Who we are</h2>
          <p>
            This website is run by <strong>{site.orgName}</strong> (“BrandZaha”, “we”, “us”), {c.address}. You can reach us at{' '}
            <a href={`mailto:${c.email}`}>{c.email}</a> or {c.phone}. We decide how the personal data collected on this website is used,
            and we handle it in line with India’s Digital Personal Data Protection Act, 2023 and the Information Technology Act, 2000.
          </p>
          <p>
            This policy covers brandzaha.com. Our Zaha app for Shopify stores, and the websites we build for clients, have their own terms
            and privacy notices.
          </p>

          <h2>What we collect</h2>
          <h3>When you contact us or request services</h3>
          <p>Through the contact forms, the service shop at <Link href="https://brandzaha.com/shop">/shop</Link> and the Zaha for Shopify form, we collect what you enter:</p>
          <ul>
            <li>your name, phone / WhatsApp number and, if you give it, your email address;</li>
            <li>your business or brand name, and your Shopify store address on the Zaha form;</li>
            <li>the services you choose and their quantities, your budget, timeline, message and any references or notes;</li>
            <li>which form or page you sent it from.</li>
          </ul>
          <h3>When you chat with Zaha AI</h3>
          <p>
            The messages you type, and any details you share in the chat, such as your name, WhatsApp number, requirement, business,
            references, budget and timeline.
          </p>
          <h3>When you talk to Zaha by voice</h3>
          <p>
            Your voice is processed to run the conversation, and a record of the call (audio and transcript) is kept by our voice provider.
            We receive the details you share on the call, such as your name, WhatsApp number, requirement, budget and timeline, with a short
            summary of the call.
          </p>
          <h3>Automatically</h3>
          <ul>
            <li>
              <strong>Analytics:</strong> we use Google Analytics through Google Tag Manager to see how the site is used, for example
              pages visited, time on page, device, browser, the site that sent you and approximate location (city or country). It uses
              cookies.
            </li>
            <li><strong>Server logs:</strong> your IP address, the time and the page requested, used to keep the site secure and fix errors.</li>
            <li>
              <strong>Your cart:</strong> the services you add in the shop are saved in your own browser (local storage) so they are still
              there when you come back. They are not sent to us until you send a request.
            </li>
          </ul>
          <p>We do not take payments on this website and do not collect card or bank details here.</p>

          <h2>Why we use it</h2>
          <ul>
            <li>To reply to your enquiry, prepare a plan and a quote, and contact you about it on WhatsApp, phone or email.</li>
            <li>To deliver the services you hire us for and manage our work together.</li>
            <li>To understand how the website is used and improve it.</li>
            <li>To keep the website secure and stop spam and abuse.</li>
            <li>To meet our legal, tax and accounting obligations.</li>
          </ul>
          <p>
            By sending a form, a shop request, a chat message or making a voice call, you consent to us using the details you share for
            these purposes. We do not sell your personal data, and we do not add you to marketing lists without your permission.
          </p>

          <h2>Who we share it with</h2>
          <p>We share personal data only with the service providers that help us run this website and our business:</p>
          <ul>
            <li><strong>Google</strong>: Gmail, where enquiries are emailed to us, and Google Analytics / Tag Manager.</li>
            <li><strong>BZFlow</strong>: our own customer management system, hosted on our server, where enquiries are saved as leads.</li>
            <li><strong>Anthropic</strong>: its Claude AI writes Zaha’s replies in the chat, so chat messages are sent to Anthropic to answer them.</li>
            <li><strong>ElevenLabs</strong>: runs Zaha’s voice calls and keeps the call records.</li>
            <li><strong>Hostinger</strong>: hosts our servers.</li>
            <li>
              <strong>Meta (Instagram, WhatsApp)</strong>: some case studies show Instagram posts, and Instagram may set its own cookies when
              they load; if you message us on WhatsApp, WhatsApp’s own terms apply.
            </li>
            <li>Government authorities, but only when the law requires it.</li>
          </ul>
          <p>
            Some of these providers process data outside India, including in the United States. We use well-known providers that protect
            data with their own security and privacy commitments.
          </p>

          <h2>How long we keep it</h2>
          <ul>
            <li>
              <strong>Enquiries and leads:</strong> for as long as we need them to respond to you and while we work together. If you don’t
              become a client, we delete or anonymise your details when they are no longer needed, or sooner if you ask.
            </li>
            <li><strong>Client records:</strong> for as long as tax and accounting laws require.</li>
            <li><strong>Voice call records:</strong> kept by ElevenLabs under our account settings; we delete them on request.</li>
            <li><strong>Analytics:</strong> under our Google Analytics data-retention settings.</li>
          </ul>

          <h2>Your rights</h2>
          <p>Under the Digital Personal Data Protection Act, 2023, you can ask us to:</p>
          <ul>
            <li>tell you what personal data we hold about you and how we use it;</li>
            <li>correct, complete or update it;</li>
            <li>delete it, unless we must keep it by law;</li>
            <li>withdraw your consent at any time (this does not affect what we did before you withdrew it);</li>
            <li>nominate someone to use these rights for you if you are unable to;</li>
            <li>resolve a complaint about how we handled your data.</li>
          </ul>
          <p>
            Email <a href={`mailto:${c.email}?subject=Privacy%20request`}>{c.email}</a> with the subject “Privacy request”, or call{' '}
            {c.phone}. We may ask you to confirm who you are before acting on a request. If you are not satisfied with our answer, you can
            complain to the Data Protection Board of India.
          </p>

          <h2>Cookies</h2>
          <p>
            We use Google Analytics cookies to measure visits. Instagram may set cookies on case-study pages with embedded posts. You can
            block or delete cookies in your browser settings; the website still works without them.
          </p>

          <h2>Security</h2>
          <p>
            The website uses HTTPS, our systems are protected by passwords and limited access, and we only give access to people who need
            it. No method of sending or storing data is completely secure, but we work to protect yours and will tell you and the
            authorities about a breach as the law requires.
          </p>

          <h2>Children</h2>
          <p>This website is meant for businesses and adults. We do not knowingly collect personal data from anyone under 18.</p>

          <h2>Links to other websites</h2>
          <p>Our case studies link to our clients’ websites and social media. Their own privacy policies apply there.</p>

          <h2>Changes to this policy</h2>
          <p>We may update this policy. The date at the top shows the latest version.</p>

          <h2>Contact and grievances</h2>
          <p>
            For any question or complaint about your personal data, contact:<br />
            <strong>{site.orgName}</strong><br />
            {c.address}<br />
            Email: <a href={`mailto:${c.email}?subject=Privacy%20request`}>{c.email}</a><br />
            Phone / WhatsApp: {c.phone} ({c.hours})
          </p>
        </div>
      </section>
    </main>
  );
}
