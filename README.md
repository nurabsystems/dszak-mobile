# dszak-mobile
# DSZak Mobile Demo (React Native + Expo)

A focused mobile proof demonstrating the student-facing features required by the DSZak PRDs, consuming the same shared `/api/v1` backend as the web prototype.

## Features Demonstrated

- **Shared `/api/v1` API integration** — one authoritative Node.js/MongoDB backend for web and mobile
- **KaTeX math rendering** — via WebView on native, iframe fallback on web
- **Typed answer submission** with **server-side Nerdamer equivalence**
- **Idempotent submissions** (`Idempotency-Key` header) — retries never duplicate XP or attempts
- **Progress sync** — reads `/api/v1/progress/:userId`
- **Push notification registration** — Expo push token (device) / VAPID (web)
- **Responsive scrolling** — `ScrollView` + `KeyboardAvoidingView` for small screens
- **Demo login** — stores token in `expo-secure-store`

## Tech Stack

- React Native (Expo SDK 58)
- TypeScript
- React Navigation
- Axios
- expo-secure-store
- expo-notifications
- react-native-webview

## API Endpoints Used

- `POST /api/v1/auth/login` — demo token
- `GET /api/v1/questions/:id` — question metadata
- `POST /api/v1/attempts` — idempotent submission (requires `Idempotency-Key` header)
- `GET /api/v1/progress/:userId` — shared progress

## Live Backend

`https://dszaak-demo.onrender.com`

*(Free tier may take 30–50s to wake on first request.)*

## Local Development

```bash
npm install
npx expo start

## Android APK (Preview Build)

Install the latest preview APK on Android:

- Build page: https://expo.dev/accounts/nurabsystems/projects/dszak-mobile/builds/d767ab95-fb80-4fb1-9709-7e8d69188726

Or scan the QR code from the EAS build terminal / dashboard.

## What This Proves

- Shared `/api/v1` integration for web and mobile
- Server-side Nerdamer math equivalence
- Idempotent submission (`Idempotency-Key`) — no duplicate XP on retry
- SignUp/Login, progress sync, push notification registration
- Mobile-safe scrolling and keyboard handling