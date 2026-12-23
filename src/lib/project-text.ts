/** Text helpers for project frontmatter: typography, inline code, link hosts. */

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Typographer's quotes and dashes, as the markdown renderer sets the write-up
 * body, so frontmatter and quoted sections match it: ' → ’, "x" → “x”, -- → –.
 */
export function smart(text: string): string {
  return text
    .replace(/(^|[\s([{\u2014-])"/g, '$1\u201c')
    .replace(/"/g, '\u201d')
    .replace(/(^|[\s([{\u2014-])'/g, '$1\u2018')
    .replace(/'/g, '\u2019')
    .replace(/---/g, '\u2014')
    .replace(/--/g, '\u2013');
}

/** Escaped HTML with soft-wrapped lines joined and `code` spans preserved. */
export function inline(md: string): string {
  // Odd-indexed parts are code spans: kept verbatim, never smartened.
  return md
    .replace(/\s*\n\s*/g, ' ')
    .trim()
    .split(/`([^`]+)`/)
    .map((part, i) => (i % 2 ? `<code>${escapeHtml(part)}</code>` : escapeHtml(smart(part))))
    .join('');
}

/**
 * The first sentence of a description, for places that show only one. A stop
 * right after a capital (the "U.S." in "live U.S. Treasury rates") doesn't end it.
 */
export function firstSentence(text: string): string {
  return smart(text).split(/(?<=[^A-Z][.!?])\s+/)[0];
}

/** "https://www.example.com/x" → "example.com". */
export function host(url?: string): string | undefined {
  return url ? new URL(url).hostname.replace(/^www\./, '') : undefined;
}
