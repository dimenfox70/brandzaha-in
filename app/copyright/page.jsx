import Link from 'next/link';
import { site } from '@/lib/site';
import Reveal from '@/components/Reveal';
import SplitText from '@/components/SplitText';
import Breadcrumbs from '@/components/Breadcrumbs';

const UPDATED = '4 December 2026';
// Copyright and permission requests go to the founder.
const RIGHTS_EMAIL = site.contact.rightsEmail || site.contact.email;
const host = site.domain.replace(/^https?:\/\//, '');

export const metadata = {
  title: 'Copyright',
  description: `Copyright notice for ${host}: who owns the content, how you may use it, trademarks, client work, and how to report infringement or ask for permission.`,
  alternates: { canonical: 'https://brandzaha.com/copyright' },
};

export default function Copyright() {
  const year = new Date().getFullYear();
  return (
    <main id="main">
      <Breadcrumbs visible={false} items={[{ name: 'Copyright', path: '/copyright' }]} />
      <section className="page-head wrap">
        <p className="eyebrow"><Reveal as="span">Legal</Reveal></p>
        <h1 className="page-head__title"><SplitText hero text="Copyright" />{' '}<br /><span className="text-accent"><SplitText hero text="notice." /></span></h1>
        <Reveal as="p" className="page-head__lead lead" delay={0.15}>© {site.founded}–{year} {site.orgName}. All rights reserved.</Reveal>
        <p className="dim mt-1">Last updated: {UPDATED}</p>
      </section>

      <section className="section wrap" style={{ paddingTop: 'clamp(2rem, 4vw, 3rem)' }}>
        <div className="prose prose--legal">
          <h2>Who owns this content</h2>
          <p>
            Everything on {host}, including the text, photographs, illustrations, graphics, logos, videos, animations, page designs and
            source code, is owned by <strong>{site.orgName}</strong> (“BrandZaha”, “we”, “us”) or by the people who have licensed it to us.
            It is protected by the Copyright Act, 1957 of India and by international copyright treaties.
          </p>

          <h2>What you may do</h2>
          <p>You are welcome to:</p>
          <ul>
            <li>view and read the pages of this website;</li>
            <li>share links to our pages, or quote a short extract, as long as you name BrandZaha and link back to the page;</li>
            <li>save or print a page for your own personal, non-commercial reference.</li>
          </ul>
          <p>
            Please don’t copy, republish, sell, edit, adapt or distribute our content, designs or code, in whole or in part, for any commercial
            purpose, and don’t present it as your own, without our written permission. Scraping the website to build another product or to train
            AI models also needs our written permission.
          </p>

          <h2>Trademarks</h2>
          <p>
            BrandZaha, Brandzaha Creative Agency, Zaha AI and our logos are trademarks of {site.orgName}. You may not use them in a way that suggests
            we endorse you or that you are part of BrandZaha.
          </p>
          <p>
            The names, logos and websites of our clients shown in our portfolio belong to those clients. We show them only to describe the work we
            did for them.
          </p>

          <h2>Work we create for clients</h2>
          <p>
            Who owns the websites, designs, content and code we make for a client is set by our agreement with that client. Seeing a project in
            our portfolio does not give anyone else the right to copy or reuse it.
          </p>

          <h2>Third-party material</h2>
          <p>
            Some images, fonts, icons and software on this website are used under licence from their owners and remain their property. Links to
            other websites are for convenience; we don’t control their content.
          </p>

          <h2>Reporting infringement</h2>
          <p>
            If you believe something on this website uses your copyrighted work without permission, email us at{' '}
            <a href={`mailto:${RIGHTS_EMAIL}?subject=${encodeURIComponent(`Copyright notice — ${host}`)}`}>{RIGHTS_EMAIL}</a> with:
          </p>
          <ol>
            <li>your name and contact details;</li>
            <li>a description of the work you believe has been copied;</li>
            <li>the link to the page on this website where it appears;</li>
            <li>a statement that you own the work or are authorised to act for the owner, and that the information you give is accurate.</li>
          </ol>
          <p>We will review every notice and reply, and remove the material if the claim is valid.</p>

          <h2>Asking for permission</h2>
          <p>
            To use our content for anything beyond what is allowed above, for example in an article, a course or a presentation, email{' '}
            <a href={`mailto:${RIGHTS_EMAIL}?subject=${encodeURIComponent('Permission request')}`}>{RIGHTS_EMAIL}</a> and tell us what you would
            like to use and where. See also our <Link href="/privacy-policy">Privacy Policy</Link>.
          </p>
        </div>
      </section>
    </main>
  );
}
