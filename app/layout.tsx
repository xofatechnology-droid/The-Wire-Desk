import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, DM_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { SiteChrome } from '@/components/SiteChrome';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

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
    <html
      lang="en"
      className={`${plusJakarta.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#F3F4F6] text-[#090D18] font-body antialiased selection:bg-[#E50914] selection:text-white">
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}