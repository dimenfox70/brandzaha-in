import { revalidatePath } from 'next/cache';

// After an admin save: rebuild every page on its next visit (shop, home, work, case
// studies…). The sitemap and llms.txt files are built on every request anyway.
export function revalidateSite() {
  revalidatePath('/', 'layout');
}
