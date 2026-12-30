import { describe, expect, it } from 'vitest';
import { openingViews } from './analytics';

const views = (path: string, notFound?: boolean) => openingViews(new URL(path, 'https://notar.nyc'), notFound);

describe('openingViews', () => {
  it('counts a plain visit once', () => {
    expect(views('/')).toEqual(['/']);
  });

  it('adds a view for visits from the LinkedIn link', () => {
    expect(views('/?utm_source=linkedin')).toEqual(['/', '/from-linkedin']);
    expect(views('/?utm_source=LinkedIn&utm_medium=social#contact')).toEqual(['/', '/from-linkedin']);
  });

  it('ignores other sources', () => {
    expect(views('/?utm_source=someone@example.com')).toEqual(['/']);
  });

  it('keeps missing pages apart, without their query string', () => {
    expect(views('/old/page?token=abc', true)).toEqual(['/not-found/old/page']);
  });
});
