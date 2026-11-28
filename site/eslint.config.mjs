import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';

export default defineConfig([
  ...nextVitals,
  {
    // @typescript-eslint is registered by eslint-config-next for TS files only.
    files: ['**/*.ts', '**/*.tsx'],
    rules: {
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    },
  },
  {
    // Static export with unoptimised images: plain <img> with our own srcset is intended.
    rules: { 'react/self-closing-comp': 'warn', '@next/next/no-img-element': 'off' },
  },
  // eslint-config-next already ignores .next, out, build and next-env.d.ts.
  globalIgnores(['scripts/**']),
]);
