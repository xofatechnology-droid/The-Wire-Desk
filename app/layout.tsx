import type { Metadata } from 'next';
import { Inter, Poppins, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '600', '700', '800'],
  variable: '--font-poppins',
});
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains-mono' });

export const metadata: Metadata = {
  title: 'The-Wire-Desk | Real News. Clearer View.',
  description: 'Nigeria\'s premium digital news platform covering politics, business, technology, health, world affairs, entertainment, sports, and lifestyle.',
  openGraph: {
    title: 'The-Wire-Desk | Premium Nigerian News',
    description: 'Complete wellness theme with class schedule calendars, personal trainer booking, WooCommerce membership passes, and member profile management.',
    type: 'website',
    locale: 'en_NG',
    siteName: 'The-Wire-Desk',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className={`${inter.variable} ${jetbrainsMono.variable}`}>
        {children}
      </body>
    </html>
  );
}