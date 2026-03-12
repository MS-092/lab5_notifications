# Cyber Notifications — Neon City Protocol 👋

Welcome to the **Cyber Notifications** protocol, a visually transformed Expo mobile application. This project has been upgraded from a standard template into a high-fidelity **Neon Cyberpunk** experience, featuring deep navy backgrounds, electric cyan accents, and hot magenta highlights.

## 🌌 Aesthetic: Late-Night Tokyo Backstreets
- **Primary Dark**: `#1C1B40` (Midnight Navy)
- **Accent Magenta**: `#B80E65` (Neon Pink)
- **Accent Cyan**: `#1791B1` (Electric Teal)

## 🛠️ New Cybernetic Features

### 1. Centralized Theme System
Located in `/theme`, this provides a single source of truth for:
- **Colors**: The full neon palette and surface variants.
- **Typography**: Weighted scales and cyberpunk-ready font tokens.
- **Gradients**: Tri-stop linear gradients for headers and buttons.
- **Spacing**: Consistent layout tokens.

### 2. Neon UI Component Library
Found in `/components/neon`, these custom-built components bring the app to life:
- **`<HeroBanner />`**: A shimmering, full-width gradient header for screen titles.
- **`<GlowingButton />`**: Primary and secondary buttons with animated neon glow shadows.
- **`<NeonAvatar />`**: User profile images wrapped in a glowing gradient ring.
- **`<FAB />`**: A pulsing Floating Action Button for rapid notification dispatch.
- **`<ToastNotification />`**: A global, sliding snackbar system for real-time feedback.
- **`<NeonLoader />`**: A custom ActivityIndicator replacement that pulses between magenta and cyan.
- **`<GradientDivider />`**: Decorative horizontal rules using the tri-stop palette.

### 3. Global Notification Hook
Use the `useToast()` hook to trigger notifications from any component:
```tsx
const toast = useToast();
toast.show('Transmission Received!', 'success');
```

## 📡 Notifications Engine
The core logic in `app/(tabs)/index.tsx` remains fully functional, allowing you to:
- Register for Push Tokens.
- Manage Notification Channels.
- Schedule Local Notifications via the **Glowing FAB**.
- Receive and interact with incoming payloads.

## 🚀 Get Started

1. **Install Cyber-Dependencies**
   ```bash
   npm install
   ```

2. **Initialize Protocol**
   ```bash
   npx expo start
   ```

---

*This project is optimized for Expo Go and EAS Build. Zero existing logic was broken during the visual enhancement phase.*
