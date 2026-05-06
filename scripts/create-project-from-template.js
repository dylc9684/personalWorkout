#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..');
const templateRoot = path.join(repoRoot, 'templates', 'bare-rn-workout');

const args = process.argv.slice(2);
const flags = {};
for (let i = 0; i < args.length; i += 1) {
  const arg = args[i];
  if (!arg.startsWith('--')) {
    continue;
  }
  const key = arg.slice(2);
  const value = args[i + 1] && !args[i + 1].startsWith('--') ? args[++i] : true;
  flags[key] = value;
}

function usage() {
  console.log(
    'Usage: node scripts/create-project-from-template.js --name FitTrack --display "Fit Track" --package fit-track --bundle com.example.fittrack --out ../FitTrack',
  );
}

function pascalize(input) {
  return String(input || '')
    .replace(/[^a-zA-Z0-9]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join('');
}

function npmName(input) {
  return String(input || '')
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-+/g, '-');
}

function androidSegment(input) {
  return (
    String(input || '')
      .toLowerCase()
      .replace(/[^a-z0-9_]+/g, '')
      .replace(/^[0-9]+/, '') || 'app'
  );
}

const appName = pascalize(flags.name);
if (!appName) {
  usage();
  process.exit(1);
}

const displayName =
  flags.display || appName.replace(/([a-z])([A-Z])/g, '$1 $2');
const packageName = flags.package || npmName(displayName);
const androidApplicationId =
  flags.bundle ||
  flags.androidPackage ||
  'com.example.' + androidSegment(appName);
const androidPackageName = androidApplicationId.split('.').pop();
const androidPackagePath = androidApplicationId.replace(/\./g, '/');
const outDir = path.resolve(flags.out || path.join(process.cwd(), appName));

if (!fs.existsSync(templateRoot)) {
  console.error('Template not found:', templateRoot);
  process.exit(1);
}
if (
  fs.existsSync(outDir) &&
  fs.readdirSync(outDir).length > 0 &&
  !flags.force
) {
  console.error('Output directory is not empty:', outDir);
  console.error('Pass --force to overwrite it.');
  process.exit(1);
}

const replacements = new Map([
  ['__APP_NAME__', appName],
  ['__DISPLAY_NAME__', displayName],
  ['__PACKAGE_NAME__', packageName],
  ['__ANDROID_APPLICATION_ID__', androidApplicationId],
  ['__ANDROID_PACKAGE_NAME__', androidPackageName],
  ['__ANDROID_PACKAGE_PATH__', androidPackagePath],
]);

function render(input) {
  let next = input;
  for (const [token, value] of replacements) {
    next = next.split(token).join(value);
  }
  return next;
}

function ensureDir(p) {
  fs.mkdirSync(p, {recursive: true});
}

function copyDir(src, rel = '') {
  for (const entry of fs.readdirSync(src, {withFileTypes: true})) {
    if (entry.name === 'TEMPLATE.md') {
      continue;
    }
    const srcPath = path.join(src, entry.name);
    const relPath = path.join(rel, entry.name);
    const renderedRel = render(relPath);
    const destPath = path.join(outDir, renderedRel);
    if (entry.isDirectory()) {
      ensureDir(destPath);
      copyDir(srcPath, relPath);
      continue;
    }
    const buf = fs.readFileSync(srcPath);
    ensureDir(path.dirname(destPath));
    if (buf.includes(0)) {
      fs.writeFileSync(destPath, buf);
    } else {
      fs.writeFileSync(destPath, render(buf.toString('utf8')));
    }
    fs.chmodSync(destPath, fs.statSync(srcPath).mode);
  }
}

fs.rmSync(outDir, {recursive: true, force: Boolean(flags.force)});
ensureDir(outDir);
copyDir(templateRoot);

console.log('Created project:', outDir);
console.log('Next steps:');
console.log('  cd ' + outDir);
console.log('  npm install');
console.log('  make bundle-install');
console.log('  make pods');
console.log('  make start');
