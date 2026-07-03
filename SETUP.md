# React Native WhatsApp UI — Production Setup Guide

A production-ready React Native CLI application with TypeScript, featuring scalable architecture patterns used in large-scale mobile applications.

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Project Creation](#project-creation)
3. [Dependency Installation](#dependency-installation)
4. [Folder Structure](#folder-structure)
5. [Environment Setup](#environment-setup)
6. [Android Setup](#android-setup)
7. [iOS Setup](#ios-setup)
8. [Running the Project](#running-the-project)
9. [Architecture Overview](#architecture-overview)
10. [Best Practices](#best-practices)

---

## Prerequisites

| Tool           | Version                |
| -------------- | ---------------------- |
| Node.js        | >= 20                  |
| npm            | >= 10                  |
| Xcode          | >= 15 (macOS only)     |
| CocoaPods      | >= 1.14                |
| Android Studio | Latest                 |
| JDK            | 17                     |
| Ruby           | >= 3.0 (for CocoaPods) |

### macOS (iOS + Android)

```bash
# Install Homebrew dependencies
brew install node watchman cocoapods

# Install Ruby bundler (for CocoaPods)
gem install bundler
```

### Android SDK

Ensure these are installed via Android Studio SDK Manager:

- Android SDK Platform 36
- Android SDK Build-Tools 36
- Android Emulator
- NDK 27.1.12297006

---

## Project Creation

```bash
# Create new React Native project with TypeScript
npx @react-native-community/cli@latest init reactNativeWhatsAppUi --version 0.82.0

cd reactNativeWhatsAppUi
```

---

## Dependency Installation

### Navigation

```bash
npm install @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs \
  react-native-screens react-native-safe-area-context react-native-gesture-handler \
  react-native-reanimated@^3.19.0
```

### State Management

```bash
npm install @reduxjs/toolkit react-redux redux-persist
```

### API Layer

```bash
npm install axios @tanstack/react-query
```

### Forms

```bash
npm install react-hook-form yup @hookform/resolvers
```

### Storage

```bash
npm install @react-native-async-storage/async-storage react-native-keychain
```

### Environment Variables

```bash
npm install react-native-config
```

### Notifications

```bash
npm install @react-native-firebase/app @react-native-firebase/messaging @notifee/react-native
```

### Media

```bash
npm install react-native-image-picker react-native-document-picker
```

### Utilities

```bash
npm install react-native-vector-icons react-native-svg react-native-device-info \
  react-native-permissions react-native-toast-message
```

### Development Tools

```bash
npm install -D eslint-config-prettier eslint-plugin-prettier prettier@^3.4.0 \
  husky lint-staged babel-plugin-module-resolver @types/react-native-vector-icons
```

### iOS Pods

```bash
cd ios && bundle exec pod install && cd ..
```

---

## Folder Structure

```
src/
├── api/                    # Axios instance, React Query client
│   ├── axiosInstance.ts    # Interceptors, token refresh
│   └── queryClient.ts      # React Query configuration
├── assets/                 # Images, fonts, static files
├── components/             # Reusable UI components
│   ├── Button/
│   ├── Input/
│   ├── Loader/
│   ├── EmptyState/
│   ├── Modal/
│   └── Header/
├── constants/              # App-wide constants
├── features/               # Feature-based modules
│   └── auth/
│       └── api/
├── hooks/                  # Custom React hooks
├── navigation/             # Navigation configuration
│   ├── RootNavigator.tsx   # Auth/Main switch
│   ├── AuthNavigator.tsx   # Login/Register stack
│   └── MainNavigator.tsx   # Bottom tabs
├── screens/                # Screen components
│   ├── Splash/
│   ├── Login/
│   ├── Register/
│   ├── Home/
│   ├── Profile/
│   └── Settings/
├── services/               # Native service wrappers
├── store/                  # Redux store & slices
│   └── slices/
├── theme/                  # Colors, spacing, typography
├── types/                  # TypeScript type definitions
├── utils/                  # Utility functions
└── App.tsx                 # Root application component
```

---

## Environment Setup

1. Copy the example environment file:

```bash
cp .env.example .env
```

2. Configure your variables in `.env`:

```env
API_BASE_URL=https://api.yourbackend.com
API_TIMEOUT=30000
APP_VERSION=1.0.0
ENV=development
```

3. Access in code:

```typescript
import Config from 'react-native-config';
const apiUrl = Config.API_BASE_URL;
```

---

## Android Setup

### Firebase

1. Create a project at [Firebase Console](https://console.firebase.google.com)
2. Add an Android app with package name: `com.reactnativewhatsappui`
3. Download `google-services.json` and place it in `android/app/`
4. Replace the placeholder file currently in the project

### react-native-config

Already configured in `android/app/build.gradle`:

```gradle
apply from: project(':react-native-config').projectDir.getPath() + "/dotenv.gradle"
```

### Vector Icons

Already configured via `fonts.gradle` in `android/app/build.gradle`.

### Permissions

Configured in `AndroidManifest.xml` for camera, photos, and notifications.

### Run Android

```bash
# Start Metro bundler
npm start

# Run on emulator/device (separate terminal)
npm run android

# Run on specific device
npx react-native run-android --device emulator-5556

# Run on custom port
npm run android -- --port 8082
```

---

## iOS Setup

### Firebase

1. Add an iOS app in Firebase Console
2. Download `GoogleService-Info.plist`
3. Place it in `ios/reactNativeWhatsAppUi/`
4. Replace the placeholder file currently in the project

### CocoaPods

```bash
cd ios
bundle install        # First time only
bundle exec pod install
cd ..
```

### Permissions

Configured in `Info.plist` and `Podfile` for PhotoLibrary, Notifications, and Camera.

### Run iOS

```bash
# Start Metro bundler
npm start

# Run on simulator (separate terminal)
npm run ios

# Run on specific simulator
npx react-native run-ios --simulator="iPhone 16 Pro"
```

---

## Running the Project

```bash
# Install dependencies
npm install

# iOS pods
npm run pods

# Start Metro (with cache reset if needed)
npm run start:reset

# Run Android
npm run android

# Run iOS
npm run ios

# Lint
npm run lint

# Format
npm run format

# Type check
npm run typecheck

# Run tests
npm test
```

---

## Architecture Overview

### Authentication Flow

```
Splash → Check Redux Persist → Auth Stack (Login/Register) OR Main Tabs
```

- **Redux Persist** stores auth state in AsyncStorage
- **Keychain** stores sensitive tokens securely
- **Protected routes** switch between `AuthNavigator` and `MainNavigator` based on `isAuthenticated`
- **Demo mode** in `__DEV__` allows login without a backend

### API Layer

- **Axios** instance with request/response interceptors
- Automatic Bearer token injection
- Token refresh on 401 with request queue
- **React Query** for server state caching and mutations

### Global Error Handling

- `showErrorToast()` / `showSuccessToast()` via react-native-toast-message
- React Query global mutation error handler
- Axios interceptor handles auth failures

### State Management

| Layer        | Tool                     | Purpose                 |
| ------------ | ------------------------ | ----------------------- |
| Client state | Redux Toolkit            | Auth, UI loading/errors |
| Server state | React Query              | API data, caching       |
| Persistence  | Redux Persist + Keychain | Auth tokens, user data  |

---

## Best Practices

### 1. Feature-Based Organization

Group related code by feature under `src/features/`:

```
features/
└── auth/
    ├── api/
    ├── hooks/
    ├── components/
    └── types/
```

### 2. Absolute Imports

Use `@/` path alias instead of relative paths:

```typescript
import { Button } from '@/components';
import { useAuth } from '@/hooks';
import { colors } from '@/theme';
```

### 3. Typed Navigation

Always type navigation params in `src/navigation/types.ts`.

### 4. Separation of Concerns

- **Screens**: UI layout and user interaction
- **Hooks**: Reusable stateful logic
- **Services**: Native module wrappers
- **API**: Network requests only
- **Store**: Global client state only

### 5. Environment Variables

Never commit `.env` files. Use `.env.example` as a template.

### 6. Secure Storage

- Use **Keychain** for tokens and sensitive data
- Use **AsyncStorage** for non-sensitive persisted state

### 7. Form Validation

Use `react-hook-form` + `yup` for performant, schema-based validation.

### 8. Component Design

- Keep components small and focused
- Use the theme system for consistent styling
- Export via barrel `index.ts` files

### 9. Git Hooks

Husky + lint-staged run ESLint and Prettier on every commit.

### 10. Error Boundaries

Add React Error Boundaries at the navigator level for production crash recovery.

---

## Replacing Placeholder Firebase Config

The project includes placeholder Firebase config files for bootstrapping. **Replace them before production:**

- `android/app/google-services.json`
- `ios/reactNativeWhatsAppUi/GoogleService-Info.plist`

---

## Troubleshooting

| Issue               | Solution                                         |
| ------------------- | ------------------------------------------------ |
| Metro port conflict | `npm start -- --port 8082`                       |
| Pod install fails   | `cd ios && pod deintegrate && pod install`       |
| Android build fails | `cd android && ./gradlew clean`                  |
| Cache issues        | `npm run start:reset`                            |
| Reanimated errors   | Ensure babel plugin is last in `babel.config.js` |

---

## License

Private — All rights reserved.
