# Google Play Store & Android Field App Release Guide

## Overview
Central Florida Climate Craft is packaged as an installable Progressive Web App (PWA) with offline IndexedDB diagnostic queuing (`public/sw.js` + `src/lib/offline/sync-queue.ts`) and two Android Google Play Store delivery paths:

1. **Trusted Web Activity (TWA) via Bubblewrap (Recommended for Full-Stack Next.js SSR & APIs)**
   - Uses `android-twa/twa-manifest.json` (`com.climatecraftfl.hvacos`).
   - Verify Digital Asset Links by adding your Play App Signing SHA-256 certificate fingerprint to `public/.well-known/assetlinks.json` (`sha256_cert_fingerprints`).
   - Ensures `/tap/unit/:id`, `/tap/tech/:id`, `/tap/van/:id`, and `/tap/promo/:id` NFC URLs open directly inside the installed Android app without browser chrome.

2. **Capacitor Android Wrapper (`capacitor.config.ts`)**
   - Install Android platform: `npx cap add android`
   - Point `CAPACITOR_SERVER_URL` to your deployed HTTPS URL and run `npm run cap:sync`.
   - Open in Android Studio: `npx cap open android` to build the signed `.aab` bundle for Google Play Console.

## Offline Field Attic / Closet Mode
Field technicians working in low-signal mechanical closets or attics can submit the Digital Diagnostic & EPA 2026 Refrigerant Checklist seamlessly. Failed network writes queue locally in IndexedDB and automatically synchronize to `/api/diagnostics` when connectivity returns.
