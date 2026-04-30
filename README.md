# KisanX Ultra Pro Max

A massive (70,000+ lines) React Native Expo application targeting Indian farmers with 5 deeply-navigated feature tabs, bilingual (Hindi + English) UI, glassmorphism + neumorphism styling, dark mode, mock AI assistant, and offline-first AsyncStorage persistence.

## Tabs

1. **Mandi Bhav** — State / crop pickers, mandi-wise prices, 7-day trend charts, price alerts, nearest-mandi map mock.
2. **Weather & Advice** — 7-day + hourly weather, crop advisories, pest photo diagnosis, treatment product recommendations.
3. **Schemes & Insurance** — PM-KISAN, Soil Health, Fasal Bima flows with eligibility, apply forms, preview, tracking.
4. **Marketplace** — Seeds, fertilizers, pesticides with cart, checkout (UPI/COD mock), and order tracking.
5. **Community & Help** — Expert Q&A, nearby farmers, mock video content, expert calling UI, village meetups.

## Architecture

- React Navigation bottom tabs + per-tab native stack, minimum 5 levels of navigation depth.
- Reanimated 2 + Gesture Handler for micro-animations; expo-haptics for feedback.
- expo-linear-gradient + expo-blur for glassmorphism, custom neumorphism shadows.
- `@gorhom/bottom-sheet` for quick actions and the floating AI assistant.
- AsyncStorage wraps favorites, history, cart, applications, and settings.
- Fully typed with TypeScript; large mock-data modules simulate server responses with setTimeout.

## Run

```
npm install
npm run start
```

Type-check:

```
npm run typecheck
```
