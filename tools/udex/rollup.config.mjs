import { readFileSync } from 'node:fs';
import { nodeResolve } from '@rollup/plugin-node-resolve';

// Build into a folder named after the installed UDEX version, e.g. scripts/vendor/udex/v2.64.0/.
const { dependencies } = JSON.parse(
  readFileSync(new URL('./package.json', import.meta.url), 'utf8')
);
const version = dependencies['@sapudex/web-components'].replace(/^[^0-9]*/, '');

export default {
  input: 'src/date-picker.js',

  output: {
    file: `../../scripts/vendor/udex/v${version}/udex-date-picker.js`,
    format: 'es',
    sourcemap: true,
  },

  plugins: [
    nodeResolve({
      browser: true,
    }),
  ],
};
