import { describe, expect, it } from 'vitest';
import { pickHero, type Screen } from './film';

const files = {
  tall: { av1: 'tall.av1', h264: 'tall.264' },
  wide: { av1: '1080.av1', h264: '1080.264' },
  wideSmall: { av1: '720.av1', h264: '720.264' },
};
const phone: Screen = { width: 393, height: 852, dpr: 3, reducedMotion: false, av1: true };
const laptop: Screen = { width: 1440, height: 900, dpr: 2, reducedMotion: false, av1: true };

describe('pickHero', () => {
  it('gives an upright phone the tall cut, in AV1 where it plays, else H.264', () => {
    expect(pickHero(files, phone)).toBe('tall.av1');
    expect(pickHero(files, { ...phone, av1: false })).toBe('tall.264');
  });

  it('gives large screens 1080p, and small or slow ones 720p', () => {
    expect(pickHero(files, laptop)).toBe('1080.av1');
    expect(pickHero(files, { ...laptop, width: 1024, height: 700, dpr: 1 })).toBe('720.av1');
    expect(pickHero(files, { ...laptop, effectiveType: '3g' })).toBe('720.av1');
  });

  it('shows only the still for reduced motion, Save-Data and 2G', () => {
    expect(pickHero(files, { ...phone, reducedMotion: true })).toBeNull();
    expect(pickHero(files, { ...phone, saveData: true })).toBeNull();
    expect(pickHero(files, { ...laptop, effectiveType: '2g' })).toBeNull();
  });
});
