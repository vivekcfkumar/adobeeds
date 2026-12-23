// Copies the UDEX design-token CSS into scripts/vendor/udex/v<version>/tokens/, next to the
// date-picker build. templates/sap-event/sap-event.css imports these files.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';

const FILES = ['sap_glow.css', 'font-face.css'];

const { dependencies } = JSON.parse(
  readFileSync(new URL('./package.json', import.meta.url), 'utf8')
);
const version = dependencies['@sapudex/design-tokens'].replace(/^[^0-9]*/, '');
const from = new URL('./node_modules/@sapudex/design-tokens/dist/css/', import.meta.url);
const to = new URL(`../../scripts/vendor/udex/v${version}/tokens/`, import.meta.url);

mkdirSync(to, { recursive: true });
for (const file of FILES) {
  copyFileSync(new URL(file, from), new URL(file, to));
  console.log(`copied ${file} -> scripts/vendor/udex/v${version}/tokens/${file}`);
}
