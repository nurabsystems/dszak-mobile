# DSZak Mobile Demo — React Native (Expo)

A student-facing mobile proof for the DSZak Maths Quiz platform, built with **React Native + Expo (TypeScript)** and integrated with the same shared **Node.js + MongoDB** backend used by the web prototype.

This app demonstrates how the DSZak mobile requirements (MOB-01 to MOB-06) can be delivered against one authoritative API — with secure auth, math rendering, server-side grading, idempotent submissions, progress sync, and push notification readiness.

---

## ✨ Features

- **SignUp / Login flow** with secure token storage (`expo-secure-store` on native, `localStorage` fallback on web)
- **Shared `/api/v1` integration** — same backend used by web
- **KaTeX math rendering** via WebView (native) and iframe fallback (web)
- **Typed-answer submission** with **server-side Nerdamer equivalence**
- **Idempotent submissions** using `Idempotency-Key` — retries never duplicate XP or attempts
- **Progress sync** from `/api/v1/progress/:userId`
- **Push notification registration** (development/EAS builds; graceful message in Expo Go SDK 53+ and web)
- **Responsive layout** with `ScrollView` + `KeyboardAvoidingView`
- **Navigation** via React Navigation native stack
- **Installable Android APK** built with EAS

---

## 🧱 Tech Stack

- React Native (Expo SDK 58)
- TypeScript
- React Navigation (`@react-navigation/native`, native stack)
- Axios
- `expo-secure-store`
- `expo-notifications`
- `expo-constants`
- `react-native-webview`
- EAS Build (Expo Application Services)

---

## 🔌 Shared API Endpoints Used

Base URL: `https://dszaak-demo.onrender.com`

| Method | Endpoint | Purpose |
|---|---|---|
| `POST` | `/api/v1/auth/signup` | Demo account creation + token |
| `POST` | `/api/v1/auth/login` | Demo login + token |
| `GET` | `/api/v1/questions/:id` | Versioned question metadata |
| `POST` | `/api/v1/attempts` | Idempotent submission (`Idempotency-Key` header required) |
| `GET` | `/api/v1/progress/:userId` | Shared progress (XP, attempts) |

> The Render free tier may sleep after inactivity. First request can take 30–50 seconds to wake the backend.

---

## 📱 Android Preview APK

Install the latest preview APK on an Android device:

- **EAS Build page:**  
  https://expo.dev/accounts/nurabsystems/projects/dszak-mobile/builds/d767ab95-fb80-4fb1-9709-7e8d69188726

**Installation note:** Android Play Protect may show *"App blocked to protect your device"* for sideloaded APKs. This is normal. Tap **Install anyway** or temporarily allow installation from unknown sources.

---

## ✅ Verified on Android Device

- SignUp / Login flow
- Quiz submission with `(x+1)^2` → `Correct! Mathematically equivalent.`
- XP and Attempts updated from shared backend
- Idempotent submission behavior (same key → no duplicate XP)
- Progress screen sync
- Notification permission flow (EAS build)

---

## 🛠 Local Development

### 1. Install dependencies
```bash
npm install