/**
 * Build a `mailto:` href with a default subject. The subject is encoded with
 * `encodeURIComponent`, so spaces become `%20`, not `+`, which some mail
 * clients render literally.
 */
export function buildMailtoHref(to: string): string {
  return `mailto:${to}?subject=${encodeURIComponent('New message via portfolio site')}`;
}
