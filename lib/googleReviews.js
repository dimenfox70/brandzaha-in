// Real Google reviews for BrandZaha's Business Profile.
//
// Two sources, merged (live first, duplicates dropped):
//   1. Live — Google Places API (New). Set on the server (shared/.env):
//        GOOGLE_PLACES_API_KEY   a Google Cloud key with "Places API (New)" enabled
//        GOOGLE_PLACE_ID         BrandZaha's place id (starts with "ChIJ…")
//      Google returns the overall rating, the total count and up to 5 reviews.
//      Refreshed every 6 hours.
//   2. Manual — reviews typed in /admin → Reviews (saved as <content dir>/google-reviews.json),
//      for more real reviews copied from the Business Profile (Google's API never returns more than 5).
//
// Optional: GOOGLE_REVIEWS_MIN_RATING (default 4) — reviews below it are not shown.
// With neither source set up, the section is simply not rendered.
import { getReviewsDoc } from './content';
import { site } from './site';

const FIELDS = 'id,displayName,rating,userRatingCount,reviews,googleMapsUri';
const REFRESH_SECONDS = 6 * 60 * 60;

const readManual = () => getReviewsDoc().data || {};

async function readLive(placeId, key) {
  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=en`, {
      headers: { 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': FIELDS },
      next: { revalidate: REFRESH_SECONDS },
    });
    if (!res.ok) {
      console.error('[reviews] Places API', res.status, (await res.text()).slice(0, 300));
      return null;
    }
    return await res.json();
  } catch (err) {
    console.error('[reviews] Places API unreachable:', err.message);
    return null;
  }
}

const fromPlaces = (r) => ({
  author: r.authorAttribution?.displayName || 'Google user',
  authorUrl: r.authorAttribution?.uri || '',
  photo: r.authorAttribution?.photoUri || '',
  rating: Number(r.rating) || 0,
  text: (r.text?.text || r.originalText?.text || '').trim(),
  when: r.relativePublishTimeDescription || '',
  time: r.publishTime || '',
  url: r.googleMapsUri || '',
});

const fromManual = (r) => ({
  author: String(r.author || '').trim() || 'Google user',
  authorUrl: r.authorUrl || '',
  photo: r.photo || '',
  rating: Number(r.rating) || 0,
  text: String(r.text || '').trim(),
  when: r.when || '',
  time: r.time || '',
  url: r.url || '',
});

const key = (r) => `${r.author.toLowerCase()}|${r.text.slice(0, 40).toLowerCase()}`;

export async function getGoogleReviews() {
  const placeId = process.env.GOOGLE_PLACE_ID || '';
  const apiKey = process.env.GOOGLE_PLACES_API_KEY || '';
  const minRating = Number(process.env.GOOGLE_REVIEWS_MIN_RATING || 4);

  const live = placeId && apiKey ? await readLive(placeId, apiKey) : null;
  const manual = readManual();

  const seen = new Set();
  const reviews = [...(live?.reviews || []).map(fromPlaces), ...(manual.reviews || []).map(fromManual)]
    .filter((r) => r.text && r.rating >= minRating)
    .filter((r) => (seen.has(key(r)) ? false : seen.add(key(r))));
  if (!reviews.length) return null;

  const writePlace = placeId || manual.placeId || '';
  return {
    name: live?.displayName?.text || manual.name || site.name,
    rating: Number(live?.rating ?? manual.rating) || null,
    count: Number(live?.userRatingCount ?? manual.count) || null,
    mapsUrl: live?.googleMapsUri || manual.mapsUrl || site.contact.maps,
    writeUrl: writePlace ? `https://search.google.com/local/writereview?placeid=${encodeURIComponent(writePlace)}` : manual.writeUrl || '',
    reviews,
  };
}

// For /admin → Reviews: the reviews Google sends automatically (so they aren't typed twice).
export async function getLiveGoogleReviews() {
  const placeId = process.env.GOOGLE_PLACE_ID || '';
  const apiKey = process.env.GOOGLE_PLACES_API_KEY || '';
  if (!placeId || !apiKey) return { configured: false, reviews: [] };
  const live = await readLive(placeId, apiKey);
  return { configured: true, ok: Boolean(live), rating: live?.rating ?? null, count: live?.userRatingCount ?? null, reviews: (live?.reviews || []).map(fromPlaces) };
}
