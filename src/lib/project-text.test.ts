import { describe, expect, it } from 'vitest';
import { firstSentence, host, inline, smart } from './project-text';

describe('firstSentence', () => {
  it('stops at the first sentence', () => {
    expect(firstSentence('One: a, b, and c. Two.')).toBe('One: a, b, and c.');
  });

  it('does not stop at an abbreviation', () => {
    expect(firstSentence('Priced from live U.S. Treasury rates. Every cent counts.')).toBe(
      'Priced from live U.S. Treasury rates.',
    );
  });
});

describe('inline', () => {
  it('collapses newlines into spaces', () => {
    expect(inline('a\n  b')).toBe('a b');
  });
});

describe('smart', () => {
  it('curls quotes and apostrophes', () => {
    expect(smart(`An "Add your business" flow; you're in, it's 'ok'`)).toBe(
      'An \u201cAdd your business\u201d flow; you\u2019re in, it\u2019s \u2018ok\u2019',
    );
  });

  it('leaves code spans alone inside inline()', () => {
    expect(inline("it's `a'b`")).toBe('it\u2019s <code>a\'b</code>');
  });
});

describe('host', () => {
  it('strips the protocol, path, and www', () => {
    expect(host('https://www.vouchedsoftware.com/x')).toBe('vouchedsoftware.com');
    expect(host(undefined)).toBeUndefined();
  });
});
