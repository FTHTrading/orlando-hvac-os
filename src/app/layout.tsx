import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Outfit } from 'next/font/google';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import { I18nProvider } from '@/components/I18nProvider';
import { BrandProvider } from '@/components/BrandProvider';
import { TopWeatherPromoBanner } from '@/components/TopWeatherPromoBanner';
import { AppHeader } from '@/components/AppHeader';
import { ServiceWorkerRegistrar } from '@/components/ServiceWorkerRegistrar';
import { LiquidAmbientBackdrop } from '@/components/ui/LiquidAmbientBackdrop';
import { VoiceConciergeDock } from '@/components/voice/VoiceConciergeDock';

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains-mono' });

export const metadata: Metadata = {
  title: 'Central Florida Climate Craft | Greater Orlando 24/7 HVAC Operating System',
  description:
    '20+ years of trusted Central Florida AC repair, heat pump installation, and 24/7 emergency dispatch serving St. Cloud, Lake Nona, Kissimmee, Winter Park, Dr. Phillips, Sanford, and Greater Orlando.',
  manifest: '/manifest.json',
  icons: {
    icon: '/icons/icon-192.png',
    apple: '/icons/icon-192.png',
  },
  appleWebApp: {
    capable: true,
    title: 'ClimateCraft HVAC',
    statusBarStyle: 'default',
  },
};

export const viewport: Viewport = {
  themeColor: '#0284C7',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        <ThemeProvider>
          <BrandProvider>
            <I18nProvider>
              <LiquidAmbientBackdrop />
              <ServiceWorkerRegistrar />
              <TopWeatherPromoBanner />
              <AppHeader />
              {children}
              <VoiceConciergeDock />
            </I18nProvider>
          </BrandProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
