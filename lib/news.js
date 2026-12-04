// What's New (/news): short posts with tech ideas, tech news with BrandZaha's take, and
// dev diaries. Posts are written in /admin → News (saved in <content dir>/news.json); the
// posts below are only the starting content.
//
// Body text format (also explained in the admin):
//   blank line          new paragraph
//   ## Heading          a heading
//   - item              a bullet list (consecutive lines)
//   [label](https://…)  a link

export const NEWS_TYPES = [
  { id: 'idea', label: 'Idea' },
  { id: 'tech-news', label: 'Tech news' },
  { id: 'opinion', label: 'Our take' },
  { id: 'dev-diary', label: 'Dev diary' },
];
export const newsTypeLabel = (id) => NEWS_TYPES.find((t) => t.id === id)?.label || 'Update';

export const seedNews = [
  {
    slug: 'why-our-website-showed-only-5-google-reviews',
    title: 'Why our website could only show 5 Google reviews',
    type: 'dev-diary',
    date: '2026-11-27',
    summary: 'We wanted real Google reviews on brandzaha.com. Google’s API had a limit we didn’t expect, plus an IPv6 surprise. A short dev diary on what happened and the right way to do it.',
    body: `We wanted the reviews on brandzaha.com to be real. No hand-picked quotes, no stock photos: the same reviews people see on our Google profile, pulled straight from Google.

## Step 1: the obvious tool
Google’s Places API gives a business’s rating, review count and reviews with one API key. We built the reviews section, added the key to our server, and… nothing showed up.

## The IPv6 surprise
We had locked the key to our server’s IP address, which is the right thing to do. Our test from the server worked, but the website itself was talking to Google over IPv6, and only the IPv4 address was on the allowed list. Google answered every request with “Permission denied”. Adding the server’s IPv6 address to the key fixed it in one line.

## Then the real limit: 5 reviews
The reviews appeared: five of them. That isn’t a bug. The Places API returns at most five reviews for a business, and Google picks which five. The older version of the API could sort by newest to fetch a different five, but it can no longer be switched on for new Google Cloud projects.

## The right tool: Business Profile API
The owner of a Google Business Profile can use the Business Profile API, which returns every review. It isn’t open to everyone: you apply, explain why you need it, and Google reviews the request, which can take up to two weeks. We’ve applied. Until it’s approved, our site shows the five reviews Google sends.

## Our take
- Read an API’s limits before you design the feature. “Show our reviews” sounds like one call, but the answer depends on who you are to Google: a visitor or the owner.
- Restrict every API key, and test it from the same machine and the same network route your app uses: IPv4 and IPv6.
- Don’t fake it. Real reviews with real names are worth more than polished quotes, even if there are only five for a while.

We’ll update this post when the approval comes through.`,
    cover: '',
    videoUrl: '',
    videoOrientation: 'landscape',
    sourceName: '',
    sourceUrl: '',
    published: true,
  },
];

// Recognise a video link and how to play it.
export function videoInfo(url) {
  const u = String(url || '').trim();
  if (!u) return null;
  let m;
  if ((m = u.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/))) {
    return { kind: 'youtube', id: m[1], embed: `https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&rel=0&playsinline=1`, thumb: `https://i.ytimg.com/vi/${m[1]}/hqdefault.jpg`, short: /shorts\//.test(u) };
  }
  if ((m = u.match(/instagram\.com\/(?:reel|reels|p)\/([A-Za-z0-9_-]+)/))) {
    return { kind: 'instagram', id: m[1], embed: `https://www.instagram.com/reel/${m[1]}/embed` };
  }
  if ((m = u.match(/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/))) {
    return { kind: 'drive', id: m[1], embed: `https://drive.google.com/file/d/${m[1]}/preview` };
  }
  if (/^\/uploads\/[A-Za-z0-9._-]+\.(mp4|webm)$/i.test(u) || /^https:\/\/[^\s]+\.(mp4|webm)(\?[^\s]*)?$/i.test(u)) {
    return { kind: 'file', src: u };
  }
  return null;
}

// Body text → blocks: { h } headings, strings (paragraphs), { ul } lists.
export function parseBody(text) {
  const blocks = [];
  for (const chunk of String(text || '').replace(/\r\n/g, '\n').split(/\n\s*\n/)) {
    const lines = chunk.split('\n').map((l) => l.trim()).filter(Boolean);
    let para = [];
    let list = null;
    const flush = () => {
      if (para.length) { blocks.push(para.join(' ')); para = []; }
      if (list) { blocks.push({ ul: list }); list = null; }
    };
    for (const line of lines) {
      if (/^#{2,3}\s+/.test(line)) { flush(); blocks.push({ h: line.replace(/^#{2,3}\s+/, '') }); continue; }
      if (/^[-*•]\s+/.test(line)) { if (para.length) { blocks.push(para.join(' ')); para = []; } (list ||= []).push(line.replace(/^[-*•]\s+/, '')); continue; }
      if (list) { blocks.push({ ul: list }); list = null; }
      para.push(line);
    }
    flush();
  }
  return blocks;
}
