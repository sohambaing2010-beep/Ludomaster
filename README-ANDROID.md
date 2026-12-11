# Ludo Master — Android APK build (phone-only workflow)

This project is a React + Vite app prepared for Capacitor Android packaging.

## Build an installable APK without a PC

1. Upload this project ZIP to a GitHub repository from your phone (GitHub app or mobile browser).
2. Open the repository's **Actions** tab.
3. Select **Build Ludo Master Android APK**.
4. Tap **Run workflow** and wait for the build to finish.
5. Open the completed workflow run, scroll to **Artifacts**, and download `Ludo-Master-debug-APK`.
6. Extract the downloaded artifact ZIP and tap `app-debug.apk` to install it on Android. Android may ask you to allow installation from that browser/files app.

The workflow creates a debug APK for personal testing. A Play Store release requires a separately signed release build and a private signing key.

## Local build (if you later use a computer)

```bash
npm install
npm run build
npx cap add android
npx cap sync android
cd android
./gradlew assembleDebug
```

APK output: `android/app/build/outputs/apk/debug/app-debug.apk`

## App identity

- App name: Ludo Master
- Android application ID: `com.ludomaster.game`
- Web build directory: `dist`
- App icon source: `public/icons/ludo-master-icon.png`

Note: this packaging setup wraps the existing web game in an Android shell. It does not add online multiplayer servers or change game rules/AI behavior.
