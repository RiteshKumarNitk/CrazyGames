// The game's version, kept in one place: package.json "version" (what players see: major.minor.patch) and
// "buildNumber" (a whole number that only ever goes up: Android's versionCode, iOS's CURRENT_PROJECT_VERSION; a
// store refuses an upload whose number is not higher than the last). This script writes src/version.js (the
// game shows it in Settings) and the iOS project from package.json; Android's build.gradle reads package.json.
//   node tools/version.mjs          keep everything in step with package.json and print the version
//   node tools/version.mjs patch    1.0.0 -> 1.0.1 and the build number + 1 (also: minor, major, build)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
export const SEMVER = /^(\d+)\.(\d+)\.(\d+)$/;

// the next version: patch 1.2.3 -> 1.2.4, minor -> 1.3.0, major -> 2.0.0, build keeps the version
export function bump(v, kind) {
  const m = SEMVER.exec(v); if (!m) throw new Error(`not a version: ${v}`);
  const [a, b, c] = m.slice(1).map(Number);
  if (kind === 'major') return `${a + 1}.0.0`;
  if (kind === 'minor') return `${a}.${b + 1}.0`;
  if (kind === 'patch') return `${a}.${b}.${c + 1}`;
  if (kind === 'build') return v;
  throw new Error(`unknown bump: ${kind} (patch, minor, major or build)`);
}
export const versionFile = (version, build) =>
  `// Written by tools/version.mjs from package.json: change the version there (npm run version:patch and friends).\n` +
  `export const VERSION = '${version}';\nexport const BUILD = ${build};\n`;
// the iOS project's MARKETING_VERSION and CURRENT_PROJECT_VERSION lines, set to this version and build
export const iosProject = (text, version, build) =>
  text.replace(/MARKETING_VERSION = [^;]+;/g, `MARKETING_VERSION = ${version};`).replace(/CURRENT_PROJECT_VERSION = [^;]+;/g, `CURRENT_PROJECT_VERSION = ${build};`);

function writeKeepingEol(file, text) {
  const crlf = existsSync(file) && readFileSync(file, 'utf8').includes('\r\n');
  writeFileSync(file, crlf ? text.replace(/\r?\n/g, '\r\n') : text);
}
export function sync() {
  const pkgFile = join(root, 'package.json'), pkg = JSON.parse(readFileSync(pkgFile, 'utf8'));
  if (!SEMVER.test(pkg.version) || !Number.isInteger(pkg.buildNumber) || pkg.buildNumber < 1) throw new Error('package.json needs "version": "x.y.z" and "buildNumber": a whole number from 1');
  writeKeepingEol(join(root, 'src/version.js'), versionFile(pkg.version, pkg.buildNumber));
  const ios = join(root, 'ios/App/App.xcodeproj/project.pbxproj');
  if (existsSync(ios)) writeFileSync(ios, iosProject(readFileSync(ios, 'utf8'), pkg.version, pkg.buildNumber));
  const lockFile = join(root, 'package-lock.json'); // npm keeps the version there too
  if (existsSync(lockFile)) {
    const lock = JSON.parse(readFileSync(lockFile, 'utf8'));
    if (lock.version !== pkg.version || (lock.packages && lock.packages[''] && lock.packages[''].version !== pkg.version)) {
      lock.version = pkg.version; if (lock.packages && lock.packages['']) lock.packages[''].version = pkg.version;
      writeKeepingEol(lockFile, JSON.stringify(lock, null, 2) + '\n');
    }
  }
  return pkg;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === join(process.argv[1])) {
  const kind = process.argv[2];
  if (kind) {
    const pkgFile = join(root, 'package.json'), raw = readFileSync(pkgFile, 'utf8'), pkg = JSON.parse(raw);
    pkg.version = bump(pkg.version, kind); pkg.buildNumber = (pkg.buildNumber || 0) + 1;
    writeKeepingEol(pkgFile, JSON.stringify(pkg, null, 2) + '\n');
  }
  const pkg = sync();
  console.log(`Island Outbreak ${pkg.version} (build ${pkg.buildNumber}): src/version.js and the iOS project are in step; Android reads package.json`);
}
