import type { Metadata } from 'next';
import './globals.css';
import { SiteChrome } from '@/components/SiteChrome';
import { DemoShieldWatermark } from '@/components/DemoShieldWatermark';

export const metadata: Metadata = {
  title: {
    default: 'The-Wire-Desk | Real News. Clearer View.',
    template: '%s | The-Wire-Desk',
  },
  description:
    'The-Wire-Desk is a modern digital newsroom delivering authoritative reporting on Nigerian politics, business, technology, health, world affairs, entertainment, sports, and lifestyle.',
  openGraph: {
    title: 'The-Wire-Desk | Real News. Clearer View.',
    description:
      'Authoritative digital journalism covering breaking news, politics, business, technology, health, world affairs, sports, entertainment, and lifestyle.',
    type: 'website',
    locale: 'en_NG',
    siteName: 'The-Wire-Desk',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The-Wire-Desk | Real News. Clearer View.',
    description:
      'Real News. Clearer View. Breaking news, analysis, and special reports from Lagos, Abuja, and around the world.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
        />
      </head>
      <body className="bg-[#F3F4F6] text-[#090D18] font-body antialiased selection:bg-[#E50914] selection:text-white">
        <SiteChrome>{children}</SiteChrome>
        <DemoShieldWatermark />
      </body>
    </html>
  );
}