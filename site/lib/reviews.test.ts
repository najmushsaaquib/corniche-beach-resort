import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { splitLead } from '@/components/Blocks';
import { REVIEWS } from '@/content/resort';

// Silent failure guarded: a well-meant "fix" to a guest's spelling or punctuation changes
// their words. Every review must appear exactly as the old site shows it.
const source = readFileSync(path.join(import.meta.dirname, '../../reference/reviews.md'), 'utf8');

describe('reviews', () => {
  it.each(REVIEWS.map((r) => [r.name, r.quote] as const))('%s is word for word', (_, quote) => {
    expect(source).toContain(quote);
  });

  it.each(REVIEWS.map((r) => [r.name, r.quote] as const))('%s splits without losing a character', (_, quote) => {
    const [lead, rest] = splitLead(quote);
    expect(rest ? `${lead} ${rest}` : lead).toBe(quote);
    expect(lead.length).toBeLessThan(100);
  });
});
