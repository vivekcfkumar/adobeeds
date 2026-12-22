import { nodeResolve } from '@rollup/plugin-node-resolve';

export default {
  input: 'src/date-picker.js',

  output: {
    file: '../../scripts/vendor/udex/v2.63.1/udex-date-picker.js',
    format: 'es',
    sourcemap: true,
  },

  plugins: [
    nodeResolve({
      browser: true,
    }),
  ],
};
