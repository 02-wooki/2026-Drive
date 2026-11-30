// JSX → ESM JS, CSS @import → 단일 styles.css 로 번들한다. react 는 peer 로 남긴다.
import { build } from 'esbuild';
import { rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
await rm(`${root}/dist`, { recursive: true, force: true });

await build({
  entryPoints: [`${root}/src/index.js`],
  outfile: `${root}/dist/index.js`,
  bundle: true,
  format: 'esm',
  platform: 'browser',
  target: 'es2022',
  jsx: 'automatic',
  loader: { '.js': 'jsx' },
  external: ['react', 'react-dom', 'react/jsx-runtime'],
  sourcemap: true,
});

await build({
  entryPoints: [`${root}/src/index.css`],
  outfile: `${root}/dist/styles.css`,
  bundle: true,
  minify: false,
});

console.log('built dist/index.js, dist/styles.css');
