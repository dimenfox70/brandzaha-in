import { llmsFullTxt } from '@/lib/llms';

// https://brandzaha.com/llms-full.txt — every service and case study in full, for AI assistants.
export const dynamic = 'force-dynamic'; // always current with /admin edits (tiny, quick to build)

export function GET() {
  return new Response(llmsFullTxt(), { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
}
