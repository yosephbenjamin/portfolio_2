import { getCollection } from 'astro:content';

/** All published writing, newest first (undated pieces go last, in file-name order). */
export async function getWriting() {
  const all = await getCollection('writing', ({ data }) => !data.draft);
  return all.sort((a, b) => {
    if (a.data.date && b.data.date) return b.data.date.localeCompare(a.data.date);
    if (a.data.date) return -1;
    if (b.data.date) return 1;
    return a.id.localeCompare(b.id);
  });
}

/** "2027-01-15" -> "15 Jan 2027" */
export function formatDate(d?: string) {
  if (!d) return '';
  const date = new Date(d + 'T00:00:00Z');
  if (Number.isNaN(date.getTime())) return d;
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}
