import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.climatecraftfl.hvacos',
  appName: 'Central Florida Climate Craft',
  webDir: 'out',
  server: {
    androidScheme: 'https',
    // When running in live hosted TWA/hybrid mode, set CAPACITOR_SERVER_URL to your production domain
    ...(process.env.CAPACITOR_SERVER_URL ? { url: process.env.CAPACITOR_SERVER_URL } : {}),
  },
  android: {
    allowMixedContent: false,
    captureInput: true,
    webContentsDebuggingEnabled: false,
  },
};

export default config;
