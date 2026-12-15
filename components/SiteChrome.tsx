'use client';

import { usePathname } from 'next/navigation';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { BrandProvider } from '@/components/BrandProvider';

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isStandalone =
    pathname?.startsWith('/admin') ||
    pathname === '/crud' ||
    pathname === '/crud.png' ||
    pathname?.startsWith('/crud/');

  if (isStandalone) {
    return <BrandProvider>{children}</BrandProvider>;
  }

  return (
    <BrandProvider>
      <div className="min-h-screen flex flex-col bg-[#F3F4F6]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#E50914] focus:text-white focus:rounded-lg focus:font-semibold"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </div>
    </BrandProvider>
  );
}
