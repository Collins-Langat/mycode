# Flow Pilot

A simple Expo mobile app prototype that helps distribute your weekly priorities without burnout.

## Where is the app?

The app source code is in this repository root:

- Main entry screen: `App.tsx`
- UI components: `src/components/*`
- Scheduling logic: `src/utils/scheduleBuilder.ts`
- Notifications: `src/utils/notifications.ts`

This is a React Native (Expo) app, so it does **not** open as a static website by default.

## Run it (quick start)

### 1) Install prerequisites

- Install **Node.js 20+**
- Install **Expo Go** on your phone (iOS/Android)

### 2) Install project dependencies

```bash
npm install
```

### 3) Start the app

```bash
npm run start
```

This starts Expo and shows a QR code.

### 4) Open it on your phone

- Open **Expo Go**
- Scan the QR code from the terminal/browser
- The Flow Pilot app should load on your device

### Optional: run in browser

```bash
npm run web
```

### Optional: run emulator/simulator

```bash
npm run android
npm run ios
```

## How to use the app

1. Launch app and view the default weekly plan.
2. Tap a theme pill (Midnight / Sunrise / Forest) to customize appearance.
3. Scroll through each day card to see pre-portioned activity blocks.
4. On first run, allow notifications so daily reminders can be scheduled.
5. Follow the plan blocks and adjust source data (`src/data/goals.ts`, `src/utils/scheduleBuilder.ts`) as your priorities change.

## What it does

- Builds a weekly rhythm around your fixed schedule:
  - Work: 9:00 AM - 5:00 PM
  - Gym: Monday, Tuesday, Wednesday, Friday (7:00 PM - 8:30 PM)
- Organizes these goals into realistic blocks:
  - Learn AI tools for building and exploration
  - Learn finance concepts for finance analyst roles
  - Apply for jobs
  - Build automations in Make.com
  - Write/rehearse comedy bits
  - Read more consistently
- Supports customizable themes (Midnight, Sunrise, Forest)
- Schedules daily reminder notifications (Expo notifications)

## Next features you can add

1. Drag-and-drop task editing
2. Energy level based scheduling (high/medium/low)
3. Streaks + weekly scorecard
4. Calendar sync (Google/Apple)
5. Smart auto-rescheduler when a day is missed
