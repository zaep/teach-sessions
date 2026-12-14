# Expo, React Native and npm Resources

## Knowledge

### Expo (docs.expo.dev)
- [Workflow overview](https://docs.expo.dev/workflow/overview/)
  The map of Expo: CNG, dev builds, Expo vs Expo Services. Use for: bird's-eye view, "what is Expo".
- [Continuous Native Generation](https://docs.expo.dev/workflow/continuous-native-generation/)
  Why `android/` is generated and gitignored. Use for: prebuild, CNG questions.
- [Development builds: introduction](https://docs.expo.dev/develop/development-builds/introduction/)
  What a dev build is; when to rebuild native code. Use for: Gradle-vs-Metro decisions.
- [Local app development](https://docs.expo.dev/guides/local-app-development/)
  `npx expo run:android` and local compilation. Use for: the no-EAS workflow.
- [Expo CLI reference](https://docs.expo.dev/more/expo-cli/)
  `start`, `install`, `run:android`, `prebuild`. Use for: "which command when".
- [Android Studio emulator / environment setup](https://docs.expo.dev/workflow/android-studio-emulator/)
  JDK 17 on Windows, Android SDK 37, ANDROID_HOME. Use for: the Hello-world APK ticket.
- [Config plugins: introduction](https://docs.expo.dev/config-plugins/introduction/)
  How native config survives prebuild. Use for: permissions, signing plugin.
- [Expo Router: introduction](https://docs.expo.dev/router/introduction/)
  File-based routing in `app/`. Use for: reading screen files.
- [Create a project](https://docs.expo.dev/get-started/create-a-project/)
  `npx create-expo-app@latest`. Use for: scaffolding.
- [FAQ](https://docs.expo.dev/faq/)
  Expo Go limits, cost, open source. Use for: "do I need X?".

### React Native (reactnative.dev)
- [Core components and native components](https://reactnative.dev/docs/intro-react-native-components)
  React components become real native views. Use for: what RN is.
- [JavaScript environment](https://reactnative.dev/docs/javascript-environment)
  Which JS engines run your code and what's polyfilled. Use for: "what runs on the phone".
- [Hermes](https://reactnative.dev/docs/hermes) · [Metro](https://reactnative.dev/docs/metro)
  The phone's JS engine and the PC's bundler.
- [Using TypeScript](https://reactnative.dev/docs/typescript)
  Babel strips types at bundle time; `tsc` only type-checks. Use for: TS pipeline.
- [Publishing to Google Play / signed APK](https://reactnative.dev/docs/signed-apk-android)
  keytool, gradle.properties, signingConfigs, JS bundled into the APK. Use for: release APK.

### npm and Node
- [npx](https://docs.npmjs.com/cli/v10/commands/npx) · [npm ci](https://docs.npmjs.com/cli/v10/commands/npm-ci) · [npm install](https://docs.npmjs.com/cli/v10/commands/npm-install)
  The everyday commands. Use for: npm ↔ uv mapping.
- [package-lock.json](https://docs.npmjs.com/cli/v10/configuring-npm/package-lock-json) · [scripts](https://docs.npmjs.com/cli/v10/using-npm/scripts) · [folders](https://docs.npmjs.com/cli/v10/configuring-npm/folders)
  Lockfile, `npm run`, how npm finds the project root.
- [Node: loading from node_modules](https://nodejs.org/api/modules.html#loading-from-node_modules-folders)
  The walk-up import resolution. Use for: "why no venv activation".

### TypeScript / React / Android
- [TypeScript: JSX handbook](https://www.typescriptlang.org/docs/handbook/jsx.html) · [Babel vs tsc](https://www.typescriptlang.org/docs/handbook/babel-with-typescript.html)
- [React: Writing markup with JSX](https://react.dev/learn/writing-markup-with-jsx)
- [Android: Kotlin-first](https://developer.android.com/kotlin/first)

## Wisdom (Communities)
Listed on [reactnative.dev/community/communities](https://reactnative.dev/community/communities). Learner opted in to suggestions.
- [Expo Discord](https://chat.expo.dev/)
  Run by the Expo team and community. Use for: prebuild, config plugin, `run:android` problems.
- [Reactiflux Discord](https://www.reactiflux.com/)
  Large independent React/RN community. Use for: React and TypeScript questions.
- [r/reactnative](https://www.reddit.com/r/reactnative/)
  News and discussion. Use for: "how do people usually do X" opinions.

## Gaps
- No single official page explains "what runs on PC vs phone" end to end; lessons stitch it from the RN JS environment, Metro, Hermes and signed-APK pages.
- An official statement that Node APIs (`fs`) are unavailable in RN app code.
