import { site } from '@/lib/site';
import Handshake from './Handshake';

// The one closing call to action on brandzaha.in pages: "Shake on it" opens the enquiry form
// beside a living koi pond (components/global/Handshake). Every enquiry goes to Gmail and BZFlow
// through /api/contact.
export default function BookCta({
  title = 'Shake hands. We’ll build the rest.',
  text = 'Tell us what you need: a Shopify store, a website, ads or AI. You get a plan and a quote within one business day.',
  formName = 'Home: quick enquiry',
  pageUrl = '/',
}) {
  const wa = `https://wa.me/${site.contact.phoneRaw}?text=${encodeURIComponent('Hi BrandZaha! I found you on brandzaha.in and I’d like a quote.')}`;
  return <Handshake title={title} text={text} formName={formName} pageUrl={pageUrl} wa={wa} email={site.contact.email} />;
}
