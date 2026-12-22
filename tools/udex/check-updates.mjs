import { appendFileSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const packageJson = JSON.parse(
  readFileSync(new URL('./package.json', import.meta.url), 'utf8')
);

const packages = [
  '@sapudex/web-components',
  '@sapudex/design-tokens',
];

function getLatestVersion(packageName) {
  return execFileSync(
    'npm',
    ['view', packageName, 'version'],
    { encoding: 'utf8' }
  ).trim();
}

// Hands the result to the next workflow steps (no-op when run locally).
function setOutputs(outputs) {
  if (!process.env.GITHUB_OUTPUT) return;
  const lines = Object.entries(outputs).map(([key, value]) => `${key}=${value}\n`);
  appendFileSync(process.env.GITHUB_OUTPUT, lines.join(''));
}

const installedVersions = packages.map((name) => ({
  name,
  installed: packageJson.dependencies[name],
  latest: getLatestVersion(name),
}));

console.table(installedVersions);

const currentVersions = installedVersions.map(
  (pkg) => pkg.installed.replace(/^[^0-9]*/, '')
);

const latestVersions = installedVersions.map(
  (pkg) => pkg.latest
);

if (new Set(currentVersions).size !== 1) {
  console.error('Installed UDEX package versions do not match.');
  setOutputs({ update: 'false' });
  process.exitCode = 1;
} else if (new Set(latestVersions).size !== 1) {
  console.error('Latest UDEX package versions do not match.');
  setOutputs({ update: 'false' });
  process.exitCode = 1;
} else if (currentVersions[0] === latestVersions[0]) {
  console.log('UDEX is up to date. Nothing to do.');
  setOutputs({ update: 'false', current: currentVersions[0], latest: latestVersions[0] });
} else {
  console.log(
    `UDEX update available: ${currentVersions[0]} -> ${latestVersions[0]}`
  );
  setOutputs({ update: 'true', current: currentVersions[0], latest: latestVersions[0] });
}
