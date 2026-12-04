import { getGoogleReviews } from '@/lib/googleReviews';
import Reveal from './Reveal';
import SplitText from './SplitText';
import ReviewsCarousel from './ReviewsCarousel';

// "What clients say" — real reviews from BrandZaha's Google Business Profile.
// Renders nothing until reviews are available (see lib/googleReviews.js).
export default async function GoogleReviews({ title = 'Real reviews from real clients.' }) {
  const data = await getGoogleReviews();
  if (!data) return null;
  return (
    <section className="section wrap gr" aria-labelledby="what-clients-say">
      <div className="sec-head">
        <div>
          <div className="eyebrow"><Reveal as="span">What clients say on Google</Reveal></div>
          <h2 className="h2 sec-head__title" id="what-clients-say"><SplitText text={title} /></h2>
        </div>
      </div>
      <Reveal><ReviewsCarousel data={data} /></Reveal>
    </section>
  );
}
