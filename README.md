# PULSE

**A cross-platform fitness and activity tracking app for iOS and Android.**

PULSE brings workout discovery, activity tracking, progress monitoring and device integrations together in a single mobile experience. Built with React Native and TypeScript, it explores practical mobile development patterns across both platforms.

![React Native](https://img.shields.io/badge/React%20Native-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Redux Toolkit](https://img.shields.io/badge/Redux%20Toolkit-764ABC?style=flat-square&logo=redux&logoColor=white)
![MobX](https://img.shields.io/badge/MobX-FF9955?style=flat-square&logo=mobx&logoColor=white)
![Apollo Client](https://img.shields.io/badge/Apollo%20Client-311C87?style=flat-square&logo=apollographql&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=flat-square&logo=firebase&logoColor=black)
![Platforms](https://img.shields.io/badge/Platforms-iOS%20%7C%20Android-475569?style=flat-square)

<!--
Media gallery: add the actual screenshot and video filenames after copying them
into the repository. Use relative paths for screenshots and a linked demo video.
-->

## Features

| Area | Functionality |
| --- | --- |
| **Home** | Guided onboarding, fitness articles, native HTML rendering and embedded web content |
| **Workouts** | Workout catalog, date selection, workout details, completion tracking and favorites |
| **Activity** | GPS-based distance tracking, elapsed time, sample activity history, sharing and clipboard integration |
| **Progress** | Weekly workout goal, animated progress indicator, camera capture, video recording and media selection |
| **Profile** | Biometric verification, light and dark themes, localization, contacts, network status and device information |
| **Notifications** | Local reminders and Firebase Cloud Messaging on Android |
| **Navigation** | Typed stack and tab navigation, bottom sheets and deep links |

## Architecture

PULSE follows a modular, component-based architecture with a separation of UI, navigation, application state, persistence and device integrations.

```mermaid
flowchart TD
    Entry["index.js"] --> App["App.tsx · Global providers"]
    App --> Nav["Root navigator"]
    Nav --> Public["Public stack · Authentication"]
    Nav --> Private["Private stack · Main tabs"]
    Private --> UI["Screens and reusable components"]
    Public --> UI
    UI --> MobX["MobX · Session and preferences"]
    UI --> Redux["Redux Toolkit · Workout progress"]
    UI --> Apollo["Apollo Client · Favorites"]
    UI --> Native["Services · Native device APIs"]
    MobX --> Secure["EncryptedStorage"]
    MobX --> Local["AsyncStorage"]
    Redux --> Local
    Apollo --> Schema["Local GraphQL schema · SchemaLink"]
    Schema --> Local
    Native --> Platform["iOS / Android"]
```

### State and data management

| Technology | Responsibility |
| --- | --- |
| **MobX** | Reactive session and application preferences, including theme and language |
| **Redux Toolkit** | Workout completion and progress |
| **Redux Thunk** | Restores persisted workout progress asynchronously |
| **Redux Saga** | Coordinates asynchronous persistence after progress changes |
| **Apollo Client / GraphQL** | Workout favorites, cached data, mutations and optimistic updates |
| **SchemaLink** | Executes GraphQL operations against a local schema without a separate API server |
| **AsyncStorage** | Persists ordinary application data and preferences |
| **EncryptedStorage** | Persists the local demonstration session |

Using multiple state management approaches is intentional: this is an educational portfolio project that demonstrates their different responsibilities and trade-offs, rather than a recommendation to use all of them in every production app.

### Project organization

```text
PULSE/
├── index.js         # Application entry point
├── App.tsx          # Root component and global providers
├── src/             # Screens, components and application logic
├── ios/             # iOS native project and configuration
├── android/         # Android native project and configuration
└── package.json     # Dependencies and project scripts
```

## Technology stack

| Category | Technologies |
| --- | --- |
| Core | React Native, TypeScript, React Hooks |
| Navigation | React Navigation, Native Stack, Bottom Tabs, Deep Linking |
| State | MobX, Redux Toolkit, Redux Thunk, Redux Saga |
| Data | GraphQL, Apollo Client, SchemaLink, AsyncStorage, EncryptedStorage |
| UI and motion | StyleSheet, Reanimated, SVG, LinearGradient, MaskedView, Bottom Sheet |
| Onboarding and localization | React Native Copilot, i18next, react-i18next |
| Content | React Native Render HTML, WebView |
| Device integration | Image Picker, Permissions, Biometrics, Geolocation, Contacts, NetInfo, Device Info, Share, Clipboard |
| Notifications | React Native Notifications, Firebase Cloud Messaging |
| Build tooling | Metro, npm, Xcode, Swift Package Manager, Gradle, Android SDK |

## Implementation highlights

- **Optimistic updates:** favorite changes are reflected in the UI immediately through Apollo Client; a failed mutation restores the previous state.
- **Progress persistence:** workout completion is tracked in Redux, restored from storage using a thunk and persisted through a saga.
- **GPS tracking:** location updates drive the distance calculation using the Haversine formula, with filtering of inaccurate measurements.
- **Reactive theming:** user preferences are managed with MobX and persisted locally, allowing the interface to react without restarting.
- **Native integrations:** platform permissions, system media pickers, biometrics and notification APIs are exposed through React Native libraries.

## Getting started

### Prerequisites

- Node.js and npm compatible with the project's React Native version.
- Android: Android Studio / Android SDK, an appropriate JDK and a configured emulator or device.
- iOS: macOS, Xcode and an installed iOS simulator runtime.
- For Android push testing, a Firebase-enabled Android device or emulator with Google Play services.

### Install dependencies

```bash
git clone https://github.com/VladysalvShubin/PULSE.git
cd PULSE
npm install
```

Start Metro in a separate terminal:

```bash
npm start
```

### Android

Start an Android emulator or connect a device, then run:

```bash
npm run android
```

### iOS (macOS)

Open the native Xcode project:

```bash
open ios/PULSE.xcodeproj
```

Allow Xcode to resolve the project's Swift package dependencies, select the PULSE scheme and a simulator, then run the target with **Cmd + R**. Keep Metro running for the debug build. For a physical iPhone, configure development signing with your own Apple Account and a unique bundle identifier.

### Configuration

The project uses environment configuration for application metadata and an API URL. For your own notification tests, register the Android app in a Firebase project you control and provide its matching `google-services.json` configuration. Do not commit private service-account credentials or signing keys.

## Platform support and scope

| Capability | Status |
| --- | --- |
| iOS and Android builds | Tested during development |
| Physical iPhone installation | Tested |
| Android FCM remote push | Delivery tested |
| iOS local notifications | Implemented |
| iOS remote push via APNs | Not configured |
| Camera and gallery | Implemented with native media pickers; physical camera testing requires appropriate hardware |
| Video playback | Not implemented; selected or recorded video file information is shown instead |

Authentication and GraphQL are local demonstrations, not a production authentication service or remote backend. GPS tracking runs while the application is active; continuous background tracking is outside the current scope.

## Author

**Vladyslav Shubin** — mobile and front-end development portfolio project.

[GitHub profile](https://github.com/VladysalvShubin)
