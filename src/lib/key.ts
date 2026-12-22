// Words wrapped in *stars* in the content files are the "important" words:
// they're set in Syne Mono, the rest of the text in Times New Roman.
//   "Led a team of 62 people."   ->  all Times
//   "*Led* a team of 62 people." ->  "Led" in Syne Mono
// Returns HTML, so the text is escaped first.
const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function key(text: string): string {
  return escape(text).replace(/\*([^*]+)\*/g, '<span class="key">$1</span>');
}

/** the same text with the stars removed, for places that can't show fonts (tab titles, metadata) */
export function plain(text: string): string {
  return text.replace(/\*([^*]+)\*/g, '$1');
}
