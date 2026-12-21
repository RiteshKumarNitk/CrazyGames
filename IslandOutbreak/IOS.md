# Island Outbreak on iOS

The iOS app is the same web game in Capacitor 8 (`@capacitor/ios` 8.7.1, Swift Package Manager), next to the
existing Android project. Nothing in `android/` changed. The app has not been built, signed or run on an iPhone
yet: that needs a Mac with Xcode. Nothing has been submitted anywhere.

## What is set up

| | |
|---|---|
| App ID | `com.islandoutbreak.game` (same as Android, from `capacitor.config.json`) |
| Name on the home screen | Island Outbreak (`CFBundleDisplayName`) |
| Version / build | 1.0 / 1 (`MARKETING_VERSION`, `CURRENT_PROJECT_VERSION` in the Xcode target) |
| Minimum iOS | 15.0 (Capacitor 8's template) |
| Devices | iPhone and iPad |
| Orientation | landscape left and right only, on both; `UIRequiresFullScreen` (no Split View on iPad) |
| Full screen | status bar hidden; `GameViewController` (in `AppDelegate.swift`, used by `Main.storyboard`) hides the home indicator during play and makes edge swipes need a second swipe |
| Safe areas | the web view runs edge to edge (`contentInset: never`); the page uses `viewport-fit=cover` and `env(safe-area-inset-*)` for the notch, Dynamic Island and home bar |
| Icon | `AppIcon-512@2x.png`, 1024 x 1024, no alpha channel (original art from `tools/app-art.html`) |
| Launch screen | `LaunchScreen.storyboard` shows `Splash` (2732 x 2732, the picture kept inside the middle band so any screen shape crops it cleanly) on the game's charcoal |
| Web view | no bounce scrolling, no link previews, background `#15181a` |
| Plugins | `@capacitor/haptics` 8.0.2 (vibration on hits, headshot kills, knife hits and blasts; Settings > Vibration turns it off). It needs no permission or Info.plist entry. `npx cap sync` adds it to the native projects. |
| Export compliance | `ITSAppUsesNonExemptEncryption = NO` (the app build sends nothing over the network). Check this again if networking, ads or analytics are ever added. |

Inside the app the page does not load the CrazyGames SDK (it checks for Capacitor first), so the game runs
offline, shows no ads and keeps its save in the web view's local storage.

## Building it (on a Mac)

1. `npm install`, then `npm run build` (writes `dist/`).
2. `npx cap sync ios` (copies `dist/` into the app and writes the native config). After any web change, build and sync again.
3. `npx cap open ios`. In Xcode: target App > Signing & Capabilities, pick your team (the bundle ID must be registered to that team).
4. Run on a real iPhone first, then an iPad.
5. Upload: Product > Archive, then Distribute App > App Store Connect. Apple's rule since 28 April 2026: uploads must be built with Xcode 26 or later and the iOS 26 SDK; the minimum deployment target allowed is iOS 13 (this project uses 15). Checked on Apple's Upcoming Requirements page on 20 December 2026; check it again before uploading.

Android: after this work, run `npx cap sync android` too. The Android copy of the web build in `android/app/src/main/assets/public` is older than the current game. Android uses the same art: an adaptive icon (`ic_launcher_foreground`, the picture inside the safe zone, on `#15181A`) plus legacy square and round icons, from `tools/app-art.html` ('adaptive' and 'round'). Android's splash screens are still Capacitor's placeholders.

## How the game behaves in the app
- **Sound** starts on the first tap (Play); iOS needs a tap before Web Audio plays. After a phone call or a trip to the background, the next tap brings the sound back (`'suspended'` and `'interrupted'` are both handled).
- **Background and foreground**: leaving the app pauses the run, suspends the sound and saves; coming back leaves the pause menu up.
- **Saves**: written to the Capacitor Preferences plugin (UserDefaults) as well as the web view's local storage (`islandOutbreak.save`, the same format as the web), so iOS clearing web storage when short of space loses nothing. An older build's local-storage save is copied over on the first start. The plugin (`@capacitor/preferences`) was added to the iOS project by `npx cap sync` (Package.swift); not yet run on an iPhone.
- **Offline**: everything is in the app; no network requests at all.
- **Second chance**: on the web (CrazyGames) a death can be undone once per run with a rewarded ad or coins. In the app there is no ad SDK, so the card offers coins and Give up only. If ads are ever added to the apps, App Store and Play rules for ads and the export-compliance answer above must be checked again.
- **Vibration**: through the native Haptics plugin (light, medium or heavy impacts). If the plugin is missing it falls back to `navigator.vibrate`, which iOS Safari and WKWebView do not support, so on iOS the plugin is required.
- **Memory**: the sound bank is about 8 MB of decoded audio on phones and tablets (2 takes of each sound; 11 MB on a computer), the island and props are built at start. If iOS ends the web view's process under memory pressure, the page reloads: the save written on the way to the background is kept, the run in progress is lost. Auto graphics picks Low on phones; Low draws half the trees, no shadows and no lamp lights.
- **Performance**: not measured on any iPhone or iPad. The numbers in the README come from a software renderer on a PC and only compare settings with each other. Test on the oldest device you want to support with 20 zombies on screen, at night, in a storm.

## Release checklist (none of this is done or verified)

Apple's rules change; read the current App Review Guidelines and App Store Connect help before each submission.
This list is a starting point, not a statement that the app complies.

**Before TestFlight**
- [ ] Apple Developer Program membership; bundle ID `com.islandoutbreak.game` registered
- [ ] Builds and runs from Xcode 26 or later on a real iPhone and iPad (landscape both ways, notch and Dynamic Island devices, an iPad with a home button)
- [ ] Sound after the first tap, after a call, after the app returns from the background
- [ ] Touch controls with two and three fingers; edge swipes do not leave the game mid-fight
- [ ] Saves survive closing the app from the app switcher and restarting the phone
- [ ] Offline (flight mode) from a cold start
- [ ] Frame rate and heat on the oldest supported device, Low and Auto
- [ ] Bump the build number (`CURRENT_PROJECT_VERSION`) for every upload; the version (`MARKETING_VERSION`) for every release

**App Store Connect**
- [ ] App name, subtitle, description, keywords, support URL, marketing URL (optional), copyright
- [ ] Category (Games > Action), age rating questionnaire (cartoon violence and blood against zombies; Settings has Blood off)
- [ ] Screenshots for the required iPhone and iPad sizes (landscape)
- [ ] Privacy policy URL (required for every app)
- [ ] App Privacy answers: the app build collects no data and has no tracking; confirm this is still true at submission
- [ ] Privacy manifest: Capacitor ships its own; the app's own code uses no native APIs. Check Xcode's privacy report for the archive
- [ ] Permissions: none are requested (no camera, microphone, location, tracking), so no usage strings are needed
- [ ] Export compliance answer matches `ITSAppUsesNonExemptEncryption`
- [ ] Notes for the reviewer: how to play (landscape, joystick and fire), no login needed

**TestFlight**
- [ ] Internal testers first; external testing needs Beta App Review
- [ ] Collect crash reports and feedback on several devices before submitting for review

Nothing here uploads, submits or publishes the app; that stays a manual step.
