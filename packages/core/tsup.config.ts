import { defineConfig } from 'tsup';

export default defineConfig([
  {
    entry: { index: 'src/index.ts', auto: 'src/auto-entry.ts' },
    format: ['esm', 'cjs'],
    dts: true,
    sourcemap: true,
    clean: false,
    target: 'es2022',
    treeshake: true,
  },
  {
    entry: { 'eomponents.global': 'src/global.ts' },
    format: ['iife'],
    globalName: 'EOmponents',
    outExtension: () => ({ js: '.js' }),
    minify: true,
    sourcemap: true,
    clean: false,
    target: 'es2020',
  },
]);
