# Expense Tracker — Mobile App

A simple, offline-first expense tracker built with React Native and Expo. Log in, land on a card-based dashboard, and add or view your expenses — all stored locally on the device.

## Features

- 🔐 **Login screen** — Simple email/password sign-in UI to enter the app
- 📊 **Dashboard** — Card-based menu for Add Expense, View Expenses, Total Balance, Categories, Monthly Report, Settings, and Logout
- ➕ **Add expenses** — Log an amount and description via a popup form
- 💰 **Running total** — Automatically calculates total spending from saved expenses
- 💾 **Local persistence** — Expenses are saved on-device with AsyncStorage (no backend/server required)
- 📱 **Cross-platform** — Runs on iOS, Android, and web via Expo

## Tech Stack

- [Expo](https://expo.dev) (SDK 54)
- [Expo Router](https://docs.expo.dev/router/introduction/) — file-based navigation
- React Native 0.81 + React 19
- `@react-native-async-storage/async-storage` — local data persistence
- React Navigation (bottom tabs, stack, elements)
- TypeScript config (project itself uses `.jsx` for app screens)

## Project Structure

```
Mobile_Application_Expenses_tracker/
├── app/
│   ├── _layout.jsx        # Root navigation stack
│   ├── login.jsx          # Login screen
│   └── dashboard.jsx      # Main dashboard: add/view expenses, total balance
├── components/            # Shared UI components (themed text/view, tabs, etc.)
├── constants/              # Theme constants
├── hooks/                  # Custom hooks (color scheme, theme color)
├── assets/                 # Images, icons, splash screens
├── app.json                # Expo app configuration
└── package.json
```

## Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm
- [Expo Go](https://expo.dev/go) app on your phone (for quick testing), or an Android/iOS simulator

### Installation

```bash
git clone https://github.com/AnamikaPrajapati01/Mobile_Application_Expenses_tracker.git
cd Mobile_Application_Expenses_tracker
npm install
```

### Run the app

```bash
npx expo start
```

This opens the Expo developer tools. From there you can:
- Scan the QR code with the **Expo Go** app on your phone
- Press `a` to open in an **Android emulator**
- Press `i` to open in an **iOS simulator**
- Press `w` to open in a **web browser**

Other available scripts:

```bash
npm run android   # Run directly on Android
npm run ios        # Run directly on iOS
npm run web         # Run directly in browser
npm run lint         # Lint the project
```

## How It Works

1. **Login** (`app/login.jsx`) — A styled sign-in form that navigates to the dashboard on submit (no real authentication logic wired up yet).
2. **Dashboard** (`app/dashboard.jsx`) — On load, existing expenses are read from `AsyncStorage`. Tapping **Add Expense** opens a popup to enter an amount and description; saving appends it to the list and persists it back to `AsyncStorage`. **View Expenses** and **Total Balance** read from the same in-memory/stored list to display a summary.

## Roadmap Ideas

- Persist login state / add real authentication
- Expense categories and filtering
- Monthly reports and charts
- Edit/delete individual expenses
- Sync with a backend for multi-device support
<img width="535" height="937" alt="expenses tracker" src="https://github.com/user-attachments/assets/9148a2c0-dc67-4450-a3ce-4d2a92bdcd34" />

