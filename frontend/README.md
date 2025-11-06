# MariNation Frontend (React Native + TypeScript)

## Quick Start

1. Install deps:

```bash
npm i
```

2. Platform setup:

**iOS (first time):**
```bash
npx pod-install ios
```

**Android:**
- Make sure you have Android Studio installed with Android SDK
- Start an Android emulator or connect a device
- No additional setup needed

3. Run:

**iOS:**
```bash
npm run ios
```

**Android:**
```bash
npm run android
```

Or use VS Code's Android Emulator extension to launch the app.

**Troubleshooting Android Build Issues:**

If you encounter Gradle file locking errors on Windows:
1. Stop all Gradle daemons: `cd android && gradlew.bat --stop`
2. Delete `.gradle` cache: `Remove-Item -Recurse -Force android\.gradle`
3. Try clean build: `npm run android:clean`
4. If issues persist, close Android Studio and any file explorers in the project folder
5. Temporarily disable antivirus real-time scanning for the project folder

## Tech
- React Native 0.75, TypeScript
- React Navigation (stack + tabs)
- Simple design system (tokens for colors, typography, spacing)
- Light/Dark theme via app ThemeProvider
- Basic UI components (button, dialog, nav bar, status bar, number input, progress bar/circle)
- Notifications provider (in-app toast)
- Tooltip/Coach Marks provider for feature hints

## Structure

```
src/
  components/      # reusable UI
  navigation/      # navigators
  providers/       # notifications, tooltips
  screens/         # app screens
  store/           # state (e.g., onboarding flags)
  theme/           # tokens and provider
  assets/          # fonts/logos
```

## About CSS in React Native
React Native uses JavaScript styles (not web CSS). This project models a CSS-like system using theme tokens + StyleSheet-friendly primitives for consistency and scalability across iOS and Android. If you need true CSS for web targets, add `react-native-web` and CSS tooling separately.

## Next Steps
- Replace placeholder `Icon` with `react-native-vector-icons` or SVG icons
- Implement auth state and onboarding checks
- Connect to FastAPI backend
- Add fonts and link them

