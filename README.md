# 🚀 React Native Architect Boilerplate

A production-grade, enterprise-ready **React Native & Expo Router** boilerplate built for scalability, maintainability, and rapid development. Featuring modern feature-based architecture, nested navigation (Stack + Drawer + Bottom Tabs), Zustand state management, Axios API client with auth interceptors, and typed WebSocket connectivity.

---

## 📸 Screenshots

| Dashboard (Responsive Layout) | Explore & Tabs |
| :---: | :---: |
| ![Dashboard](docs/screenshots/dashboard.png) | <img src="docs/screenshots/explore.png" width="280" alt="Explore Screen" /> |

| Notifications | Settings (Dark Mode) |
| :---: | :---: |
| ![Notifications](docs/screenshots/notifications.png) | <img src="docs/screenshots/settings-dark.png" width="280" alt="Settings Dark Mode" /> |

---

## 📁 Architecture Overview

```text
MyFirstApp/
├── assets/
│   ├── fonts/                     # Custom typography (SpaceMono, etc.)
│   └── images/                    # Icons, splash screens, and adaptive assets
├── src/
│   ├── app/                       # Expo Router navigation & routes
│   │   ├── _layout.tsx            # Root layout (Providers, Fonts, Theme, Splash)
│   │   ├── index.tsx              # Auth-aware entry redirect route
│   │   ├── (auth)/                # Authentication route group
│   │   │   ├── _layout.tsx        # Auth stack layout
│   │   │   ├── login.tsx          # Sign-in screen with guest mode
│   │   │   └── register.tsx       # Account registration screen
│   │   ├── (drawer)/              # Drawer navigation group
│   │   │   ├── _layout.tsx        # Custom drawer with user profile banner
│   │   │   ├── index.tsx          # Drawer dashboard screen
│   │   │   ├── profile.tsx        # Profile view and quick editor
│   │   │   └── settings.tsx       # Appearance (Dark/Light) & preferences
│   │   ├── (tab)/                 # Bottom tab navigation group
│   │   │   ├── _layout.tsx        # Tab bar with unread notification badges
│   │   │   ├── index.tsx          # Main tab feed screen
│   │   │   ├── explore.tsx        # Search & module explorer with debounce
│   │   │   └── notifications.tsx  # Real-time notifications screen
│   │   └── +not-found.tsx         # 404 fallback route
│   │
│   ├── components/                # Reusable UI & Layout components
│   │   ├── ui/                    # Atomic design UI elements
│   │   │   ├── app-button.tsx     # Configurable buttons (variants, sizes, loaders)
│   │   │   ├── app-input.tsx      # Form inputs with label, icons & secure toggle
│   │   │   └── app-loader.tsx     # Full-screen & inline activity indicators
│   │   └── layout/                # Screen wrapper structures
│   │       ├── app-header.tsx     # Header bar with back action and slots
│   │       └── screen-container.tsx # Safe-area, keyboard-avoiding container
│   │
│   ├── features/                  # Domain-driven feature modules
│   │   ├── auth/                  # Authentication feature
│   │   │   ├── components/        # LoginForm, RegisterForm
│   │   │   ├── hooks/             # useAuth
│   │   │   ├── services/          # authService (login, register, logout)
│   │   │   └── types.ts           # Credentials & session types
│   │   ├── profile/               # User profile feature
│   │   │   ├── components/        # ProfileCard
│   │   │   ├── hooks/             # useProfile
│   │   │   ├── services/          # profileService
│   │   │   └── types.ts           # Profile & stats types
│   │   └── notifications/         # Notification feature
│   │       ├── components/        # NotificationItem
│   │       ├── hooks/             # useNotifications (real-time listeners)
│   │       ├── services/          # notificationsService
│   │       └── types.ts           # Notification model
│   │
│   ├── services/                  # Shared network services
│   │   ├── api-client.ts          # Axios client with bearer token & error handlers
│   │   └── socket.ts              # WebSocket client with auto-reconnect & subscriptions
│   │
│   ├── hooks/                     # Cross-feature utility hooks
│   │   ├── use-theme-color.ts     # Theme color resolver
│   │   ├── use-debounce.ts        # Search & input debouncing
│   │   ├── use-network.ts         # Connectivity detection
│   │   └── use-responsive.ts      # Viewport breakpoints & responsive spacing
│   │
│   ├── store/                     # Global state management (Zustand)
│   │   ├── auth-store.ts          # User credentials & persistent session
│   │   ├── theme-store.ts         # Light/Dark/System theme switcher
│   │   ├── notifications-store.ts # Shared notifications & unread badge state
│   │   └── index.ts
│   │
│   ├── constants/                 # Design tokens & environment configs
│   │   ├── colors.ts              # Light & dark theme palettes
│   │   └── config.ts              # API URLs, socket endpoints, storage keys
│   │
│   ├── types/                     # Shared TypeScript interfaces
│   │   ├── api.ts                 # ApiResponse, PaginatedResponse, ApiError
│   │   ├── navigation.ts          # Route definitions
│   │   └── index.ts
│   │
│   └── utils/                     # Generic helpers
│       ├── storage.ts             # Type-safe AsyncStorage wrapper
│       ├── validators.ts          # Email, password & input validation
│       ├── formatters.ts          # Date & text formatters
│       └── index.ts
│
├── app.json                       # Expo application manifest
├── package.json                   # Project dependencies and run scripts
├── tsconfig.json                  # TypeScript configuration with @/* path aliases
├── jest.config.js                 # Jest + jest-expo unit test configuration
├── jest.setup.ts                  # Shared test mocks (AsyncStorage, Router, Icons)
├── eas.json                       # Expo Application Services build configurations
├── LICENSE                        # MIT License
└── .gitignore                     # Git ignore rules for node_modules, builds & keys
```

---

## 🛠️ Tech Stack & Key Libraries

- **Framework**: [Expo SDK 58](https://expo.dev) + [React Native 0.88](https://reactnative.dev)
- **Routing**: [Expo Router v58](https://docs.expo.dev/router/introduction/) (File-system based navigation)
- **Navigation Components**: Expo Router Drawer (`expo-router/drawer`) + Bottom Tabs + Native Stacks
- **State Management**: [Zustand](https://github.com/pmndrs/zustand) with persistent storage
- **Local Storage**: `@react-native-async-storage/async-storage`
- **Networking**: [Axios](https://axios-http.com) with automatic authorization interceptor
- **Real-Time**: Native WebSocket client with reconnection exponential backoff
- **Animations & Gestures**: `react-native-reanimated` + `react-native-gesture-handler`
- **Icons**: `@expo/vector-icons` (Ionicons)
- **Testing**: [Jest](https://jestjs.io/) (`jest-expo`) + [React Native Testing Library](https://callstack.github.io/react-native-testing-library/)
- **Language**: TypeScript with strict mode and path aliasing (`@/*`)

---

## ⚡ Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Development Server
```bash
npm start
```
From the interactive terminal:
- Press `a` to open in Android Emulator / device
- Press `i` to open in iOS Simulator
- Press `w` to open in Web browser

### 3. Type Checking
```bash
npm run type-check
```

### 4. Unit Testing
```bash
npm test
```

---

## 🔄 Reusing this Repository for a New Project

Whenever you want to start a new project from this template:

### Step 1: Clone or Use as GitHub Template
```bash
git clone <your-git-repo-url> MyNewApp
cd MyNewApp
rm -rf .git
git init -b main
```

### Step 2: Customize App Identifiers
Update the following fields in **`app.json`**:
```json
{
  "expo": {
    "name": "My New App",
    "slug": "my-new-app",
    "scheme": "mynewapp",
    "ios": {
      "bundleIdentifier": "com.yourcompany.mynewapp"
    },
    "android": {
      "package": "com.yourcompany.mynewapp"
    }
  }
}
```

Update `name` in **`package.json`**:
```json
{
  "name": "my-new-app"
}
```

### Step 3: Configure Environment Variables
Create a `.env` file in the project root:
```env
EXPO_PUBLIC_API_URL=https://api.yourdomain.com/v1
EXPO_PUBLIC_SOCKET_URL=wss://socket.yourdomain.com
```

### Step 4: Run the App
```bash
npm install
npm start
```

---

## 🧱 Adding a New Feature Module

To add a new feature (e.g., `products`), follow the architecture pattern:

1. **Create the Feature Folder**:
   ```
   src/features/products/
   ├── components/
   │   ├── product-card.tsx
   │   └── index.ts
   ├── hooks/
   │   └── use-products.ts
   ├── services/
   │   └── product-service.ts
   ├── types.ts
   └── index.ts
   ```

2. **Add Route Screen in `src/app/`**:
   - For a tab: create `src/app/(tab)/products.tsx`
   - For a drawer item: create `src/app/(drawer)/products.tsx`
   - For a detail screen: create `src/app/products/[id].tsx`

---

## 📦 Building with EAS (Expo Application Services)

1. Install EAS CLI globally:
   ```bash
   npm install -g eas-cli
   ```

2. Login to your Expo account:
   ```bash
   eas login
   ```

3. Build Android APK for testing:
   ```bash
   eas build --platform android --profile preview
   ```

4. Build production binaries:
   ```bash
   eas build --platform all --profile production
   ```

---

## 📄 License
MIT License. Feel free to use this architecture template for personal and commercial projects.
