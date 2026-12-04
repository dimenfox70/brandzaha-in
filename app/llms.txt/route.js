import { llmsTxt } from '@/lib/llms';

// https://brandzaha.com/llms.txt — a short guide to BrandZaha for AI assistants (llmstxt.org).
export const dynamic = 'force-dynamic'; // always current with /admin edits (tiny, quick to build)

export function GET() {
  return new Response(llmsTxt(), { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
}
