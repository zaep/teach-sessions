# Notes

## Learner preferences
- Computer scientist, 10+ yrs BI/data analyst. Strong SQL, some Python (uv/uvx) and R, old Java, comfortable with HTML/JS/CSS. Don't explain general software engineering.
- Map every new concept to a Python/uv equivalent where one exists.
- Bird's-eye view first; skip internals.
- Short lessons. Open lessons in the browser after writing them.
- Wants community suggestions (said yes, 2026-12-12).

## Project context
- App repo: `D:\dev\workspace\habit-tracker-app` (ADR 0001 = stack decisions).
- Stack: Expo default template + npm, TypeScript, Expo Router, expo-sqlite (raw SQL), expo-audio.
- Local dev builds only (`npx expo run:android` + Gradle). No Expo Go, no EAS, no Expo account. CNG: `android/` generated and gitignored.
- Release: signed APK built locally; signing config via config plugin + `~/.gradle/gradle.properties`.

## Working notes
- 2026-12-12 (superseded: project now scaffolded, see below): Toolchain NOT installed yet (Node 22 + npm 10 present; no JDK, no Android SDK). Lessons start conceptual. Once the "Hello-world APK on the phone" ticket is done, switch to the real scaffolded project's files as material.
- SEED.md holds a primer from a previous session's parametric knowledge; verify claims against primary sources before teaching them.

## Primer errata (checked against primary sources, 2026-12-12)
Teach the corrected version, not SEED.md's wording:
- **EAS is not "paid"**: optional, with a free plan and paid tiers (docs.expo.dev/faq/#how-much-does-expo-cost).
- **Signing via config plugin** is the project's own design, not an Expo-documented pattern. RN docs: `keytool` makes the keystore; passwords/alias in `~/.gradle/gradle.properties`; the `signingConfigs` block lives in `android/app/build.gradle` (reactnative.dev/docs/signed-apk-android). With CNG that file is regenerated, hence the plugin.
- **`npx expo install`** picks versions known to work with the project's react-native/SDK version, then calls the package manager inferred from the lockfile (npm here).
- **Native rebuild** recipe in the docs: `npx expo prebuild --clean`, then `npx expo run:android`. JS/TS-only changes need just Metro (`npx expo start`).
- **`run:android`** targets an emulator by default; `--device` picks a physical phone.
- **Windows JDK**: Expo docs recommend JDK 17 via `winget install Microsoft.OpenJDK.17`; Android Studio with SDK Platform 37 (Android 17), Build-Tools, `ANDROID_HOME`.
- **`<View>` maps to Android `ViewGroup`** (not `android.view.View`).
- **Kotlin**: say "Android is Kotlin-first since 2019", Java still supported, 100% interop.
- **`npx`** prompts before installing a package that isn't local; `--yes` skips the prompt.
- Current Expo SDK in docs: **58**. Create command: `npx create-expo-app@latest`.
- Unverified by a fetched page (standard behaviour, fine to state, cite carefully): TS type erasure; Node APIs like `fs` absent in RN (RN's JS environment page lists only browser-style polyfills); npm doesn't manage Node versions.

## Real project facts (scaffolded 2026-12-12, commit f18f4b9)
- Expo SDK 58 (`expo ~58.1.3`), react-native 0.88.2, react 19.3.0, typescript ~6.0.3. 25 direct deps, 592 packages in lockfile (v3).
- Screens live in **`src/app/`** (not `app/`): `_layout.tsx`, `index.tsx`, `explore.tsx`; plus `src/components`, `src/hooks`, `src/constants`.
- `main: "expo-router/entry"`. Scripts: start, reset-project, android (`expo run:android`), ios, web, lint (`expo lint`).
- Template ships web deps (`react-dom`, `react-native-web`) though the app is Android-only: a review question, not decided.
- `.gitignore` has `/android`, `/ios`, `node_modules/`, `*.jks` ✓. `android/` exists locally (generated).
- Not yet installed: expo-sqlite, expo-audio.
