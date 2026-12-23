// Android builds in one command each (Windows, macOS, Linux; the JDK is Android Studio's own when it is there):
//   npm run android:debug     a debug APK to install by hand:          release/island-outbreak-<version>-b<build>-debug.apk
//   npm run android:release   the signed Play Store bundle and an APK: release/island-outbreak-<version>-b<build>.aab / .apk
//   npm run android:keystore  once: makes the upload key the release builds are signed with
// The upload key lives outside the repository (~/.island-outbreak/upload-keystore.jks) and android/keystore.properties
// (git-ignored) holds its passwords. Back both up somewhere safe: every update on the Play Store must be signed with
// the same key (with Play App Signing a lost upload key can be reset through Play Console support, which takes days).
// The version comes from package.json (npm run version:patch before a new store upload).
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, copyFileSync, writeFileSync, readFileSync, statSync, readdirSync } from 'node:fs';
import { homedir } from 'node:os';
import { randomBytes } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { sync } from './version.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const android = join(root, 'android'), out = join(root, 'release');
const WIN = process.platform === 'win32';
const PROPS = join(android, 'keystore.properties');
const KEY_DIR = join(homedir(), '.island-outbreak'), KEY_FILE = join(KEY_DIR, 'upload-keystore.jks'), ALIAS = 'upload';

// Android Studio's JDK first (the one the Android Gradle plugin is tested with), then JAVA_HOME
function javaHome() {
  const studio = [process.env.ANDROID_JAVA_HOME, WIN && 'C:/Program Files/Android/Android Studio/jbr', process.platform === 'darwin' && '/Applications/Android Studio.app/Contents/jbr/Contents/Home', '/opt/android-studio/jbr']
    .filter(Boolean).find((p) => existsSync(p));
  const home = studio || process.env.JAVA_HOME;
  if (!home) fail('No JDK found: install Android Studio, or set JAVA_HOME (or ANDROID_JAVA_HOME) to a JDK 21.');
  return home;
}
function fail(msg) { console.error(msg); process.exit(1); }
// shell only where Windows needs one (npx, gradlew.bat): a shell splits paths with spaces (C:\Program Files)
// (with a shell the command goes as one line: every argument here is a plain word or a path quoted by hand)
const spawnIt = (cmd, args, opts) => (opts.shell ? spawnSync([cmd, ...args].join(' '), { ...opts }) : spawnSync(cmd, args, opts));
function run(cmd, args, opts = {}) {
  const r = spawnIt(cmd, args, { stdio: 'inherit', shell: false, ...opts });
  if (r.status !== 0) fail(`failed: ${cmd} ${args.join(' ')}`);
}
// the wrapper by its full path (cmd.exe may not look in the current folder), quoted for the spaces in it
const gradle = (tasks, J) => run(WIN ? `"${join(android, 'gradlew.bat')}"` : './gradlew', [...tasks, '-q'], { cwd: android, shell: WIN, env: { ...process.env, JAVA_HOME: J } });
const tool = (J, name) => join(J, 'bin', WIN ? `${name}.exe` : name);
function prepare() {
  const pkg = sync(); // src/version.js and the iOS project follow package.json
  run(process.execPath, [join(root, 'tools/build.mjs')]);
  run('npx', ['cap', 'sync', 'android'], { cwd: root, shell: WIN });
  mkdirSync(out, { recursive: true });
  return pkg;
}
const name = (pkg) => `island-outbreak-${pkg.version}-b${pkg.buildNumber}`;
const mb = (f) => `${(statSync(f).size / 1048576).toFixed(1)} MB`;
// the Android SDK (ANDROID_HOME, or sdk.dir in android/local.properties, which Android Studio writes)
function sdkDir() {
  const env = process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT; if (env && existsSync(env)) return env;
  const lp = join(android, 'local.properties'); if (!existsSync(lp)) return null;
  const m = /sdk\.dir=(.+)/.exec(readFileSync(lp, 'utf8')); return m ? m[1].trim().replace(/\\:/g, ':').replace(/\\\\/g, '\\') : null;
}
// an APK's signer, by apksigner (a new APK has only the v2/v3 signature, which keytool cannot read)
function apkSigner(J, file) {
  const sdk = sdkDir(), bt = sdk && join(sdk, 'build-tools'); if (!bt || !existsSync(bt)) return null;
  const ver = readdirSync(bt).filter((d) => /^\d+\.\d+\.\d+/.test(d)).sort((a, b) => a.localeCompare(b, undefined, { numeric: true })).pop(); if (!ver) return null;
  const bin = join(bt, ver, WIN ? 'apksigner.bat' : 'apksigner');
  const r = spawnIt(WIN ? `"${bin}"` : bin, ['verify', '--print-certs', WIN ? `"${file}"` : file], { encoding: 'utf8', shell: WIN, env: { ...process.env, JAVA_HOME: J, PATH: `${join(J, 'bin')}${WIN ? ';' : ':'}${process.env.PATH}` } });
  const dn = /certificate DN: (.+)/.exec(r.stdout || ''), sha = /certificate SHA-256 digest: ([0-9a-f]+)/.exec(r.stdout || '');
  return r.status === 0 && dn ? `${dn[1].trim()} (SHA-256 ${sha ? sha[1].slice(0, 16) + '...' : '?'})` : null;
}
// who signed it, from the file's own signature (a bundle's JAR signature; an APK through apksigner)
function signer(J, file) {
  if (file.endsWith('.apk')) return apkSigner(J, file);
  const r = spawnSync(tool(J, 'keytool'), ['-printcert', '-jarfile', file], { encoding: 'utf8' });
  const owner = /Owner: (.+)/.exec(r.stdout || ''), sha = /SHA256: ([0-9A-F:]+)/.exec(r.stdout || '');
  return owner ? `${owner[1]} (SHA-256 ${sha ? sha[1].slice(0, 23) + '...' : '?'})` : null;
}

const cmd = process.argv[2];
if (cmd === 'keystore') {
  if (existsSync(PROPS)) fail(`android/keystore.properties exists already: nothing made. Release builds are signed with the key it names.`);
  if (existsSync(KEY_FILE)) fail(`${KEY_FILE} exists but android/keystore.properties does not. Write keystore.properties by hand (storeFile, storePassword, keyAlias, keyPassword) instead of making a new key: the Play Store wants the same key for every update.`);
  const J = javaHome(), pass = randomBytes(18).toString('base64url');
  mkdirSync(KEY_DIR, { recursive: true });
  // the password goes to keytool through the environment, not the command line
  run(tool(J, 'keytool'), ['-genkeypair', '-keystore', KEY_FILE, '-storetype', 'PKCS12', '-alias', ALIAS, '-keyalg', 'RSA', '-keysize', '2048', '-validity', '10000',
    '-dname', 'CN=Island Outbreak, O=Island Outbreak', '-storepass:env', 'IO_KS_PASS', '-keypass:env', 'IO_KS_PASS'], { env: { ...process.env, IO_KS_PASS: pass } });
  writeFileSync(PROPS, `# The upload key for release builds. Never commit this file or the keystore. Back both up somewhere safe.\nstoreFile=${KEY_FILE.replace(/\\/g, '/')}\nstorePassword=${pass}\nkeyAlias=${ALIAS}\nkeyPassword=${pass}\n`);
  console.log(`made the upload key: ${KEY_FILE}\nand android/keystore.properties (its passwords; git-ignored).\nBack up BOTH now (a password manager or an encrypted drive): every Play Store update must be signed with this key.`);
} else if (cmd === 'debug') {
  const J = javaHome(), pkg = prepare();
  gradle(['assembleDebug'], J);
  const apk = join(out, `${name(pkg)}-debug.apk`);
  copyFileSync(join(android, 'app/build/outputs/apk/debug/app-debug.apk'), apk);
  console.log(`debug APK ${pkg.version} (build ${pkg.buildNumber}): ${apk} (${mb(apk)})`);
} else if (cmd === 'release') {
  if (!existsSync(PROPS)) fail('No android/keystore.properties: run `npm run android:keystore` once to make the upload key (or write the file for a key you already have).');
  const storeFile = /storeFile=(.+)/.exec(readFileSync(PROPS, 'utf8'));
  if (!storeFile || !existsSync(storeFile[1].trim())) fail(`The keystore named in android/keystore.properties is missing (${storeFile ? storeFile[1].trim() : 'no storeFile line'}). Restore it from your backup.`);
  const J = javaHome(), pkg = prepare();
  gradle(['bundleRelease', 'assembleRelease'], J);
  const aab = join(out, `${name(pkg)}.aab`), apk = join(out, `${name(pkg)}.apk`);
  copyFileSync(join(android, 'app/build/outputs/bundle/release/app-release.aab'), aab);
  copyFileSync(join(android, 'app/build/outputs/apk/release/app-release.apk'), apk);
  const by = signer(J, apk), byAab = signer(J, aab);
  if (!by || !byAab) fail(`built, but a file is not signed (apk: ${by || 'no signature'}, aab: ${byAab || 'no signature'})`);
  console.log(`release ${pkg.version} (build ${pkg.buildNumber}), signed by ${by}\n  Play Store bundle: ${aab} (${mb(aab)})\n  APK to install by hand: ${apk} (${mb(apk)})`);
} else {
  fail('usage: node tools/android.mjs debug | release | keystore');
}
