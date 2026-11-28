import { defineConfig } from 'vitest/config';
import path from 'path';

/**
 * Tests cover pure logic only (see docs/adr/0001-selective-testing.md), so the
 * default node environment is enough — no jsdom, no component harness.
 */
export default defineConfig({
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, './') },
  },
  test: {
    environment: 'node',
    include: ['lib/**/*.test.ts'],
  },
});
