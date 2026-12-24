import { describe, expect, it } from 'vitest';
import { buildMailtoHref } from './contact';

describe('buildMailtoHref', () => {
  it('sets the address and a default subject, with spaces as %20', () => {
    const href = buildMailtoHref('someone@example.com');
    const url = new URL(href);

    expect(url.protocol).toBe('mailto:');
    expect(url.pathname).toBe('someone@example.com');
    expect(url.searchParams.get('subject')).toBe('New message via portfolio site');
    expect(href).toContain('subject=New%20message%20via%20portfolio%20site');
  });
});
