'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';
import {
  Calendar,
  ChevronDown,
  Home,
  Menu,
  Search,
  Sun,
  CloudSun,
  X,
  ArrowRight,
  Clock,
  Video,
  Phone,
  Mail,
} from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { CATEGORIES, searchAllPosts } from '@/lib/data';
import { MARKETPLACE_HOME_URL, MARKETPLACE_PRODUCT_URL, SITE_INFO } from '@/lib/site-info';

const WEATHER_CITIES = [
  { city: 'Lagos', temp: '28°C', condition: 'Partly Sunny', icon: 'sun' },
  { city: 'Abuja', temp: '31°C', condition: 'Clear Skies', icon: 'sun' },
  { city: 'Port Harcourt', temp: '27°C', condition: 'Humid Breeze', icon: 'cloud' },
  { city: 'Kano', temp: '33°C', condition: 'Warm & Dry', icon: 'sun' },
  { city: 'London', temp: '11°C', condition: 'Crisp & Cool', icon: 'cloud' },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [weatherOpen, setWeatherOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState(WEATHER_CITIES[0]);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [dateDisplay, setDateDisplay] = useState('Mon, Dec 14, 2026');
  const [timeDisplay, setTimeDisplay] = useState('WAT');
  const [salesBarHeight, setSalesBarHeight] = useState(58);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const salesBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = salesBarRef.current;
    if (!el) return;
    const measure = () => setSalesBarHeight(el.getBoundingClientRect().height);
    measure();
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null;
    ro?.observe(el);
    window.addEventListener('resize', measure, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setDateDisplay(
        now.toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        })
      );
      setTimeDisplay(
        now.toLocaleTimeString('en-NG', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        })
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 110);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      setTimeout(() => searchInputRef.current?.focus(), 60);
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setMobileMenuOpen(false);
        setWeatherOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  const liveMatches = searchQuery.trim().length >= 2 ? searchAllPosts(searchQuery).slice(0, 4) : [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    setSearchOpen(false);
    router.push(`/search?q=${encodeURIComponent(q)}`);
  };

  const scrollToNewsletter = () => {
    const el = document.getElementById('twd-newsletter');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const input = el.querySelector('input[type="email"]') as HTMLInputElement | null;
      setTimeout(() => input?.focus(), 450);
    } else {
      router.push('/#twd-newsletter');
    }
  };

  return (
    <header className="w-full bg-white shadow-sm relative z-40" id="site-header">
      {/* 0. FLOATING XOFA MARKETPLACE & SALES CONTACT BAR */}
      <div
        ref={salesBarRef}
        className="fixed top-0 left-0 right-0 z-[55] bg-[#111827]/95 backdrop-blur-md text-white border-b border-white/15 py-2.5 shadow-md"
      >
        <div className="twd-container flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            <a
              href={`tel:${SITE_INFO.contact.phone.replace(/[^\d+]/g, '')}`}
              className="inline-flex items-center gap-2 text-base sm:text-[17px] font-normal text-white hover:text-[#ff6b72] transition-colors whitespace-nowrap"
            >
              <Phone className="w-[18px] h-[18px] text-[#E50914] shrink-0" aria-hidden="true" />
              <span>{SITE_INFO.contact.phone}</span>
            </a>
            <span className="hidden sm:inline text-white/30" aria-hidden="true">|</span>
            <a
              href={`mailto:${SITE_INFO.contact.email}`}
              className="inline-flex items-center gap-2 text-base sm:text-[17px] font-normal text-white hover:text-[#ff6b72] transition-colors whitespace-nowrap"
            >
              <Mail className="w-[18px] h-[18px] text-[#E50914] shrink-0" aria-hidden="true" />
              <span>{SITE_INFO.contact.email}</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={MARKETPLACE_PRODUCT_URL}
              className="wiredesk-get-template-cta"
              title="Get The Wire Desk Template"
            >
              Get Template &rarr;
            </a>
            <a
              href={MARKETPLACE_HOME_URL}
              className="wiredesk-marketplace-backlink"
              title="Back to XOFA Marketplace"
            >
              &larr; Back to Marketplace
            </a>
          </div>
        </div>
      </div>
      <div style={{ height: salesBarHeight }} aria-hidden="true" />

      {/* 1. TOP UTILITY BAR */}
      <div className="bg-[#090D18] text-gray-200 text-xs border-b border-white/10">
        <div className="twd-container flex items-center justify-between h-9 gap-3">
          {/* Left: Date, Time & Interactive Weather */}
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <div className="inline-flex items-center gap-1.5 text-gray-200 whitespace-nowrap shrink-0">
              <Calendar className="w-3.5 h-3.5 text-gray-400" aria-hidden="true" />
              <span className="font-medium">{dateDisplay}</span>
              <span className="hidden md:inline text-gray-500">·</span>
              <span className="hidden md:inline font-mono text-[11px] text-gray-300 tabular-nums">
                {timeDisplay}
              </span>
            </div>

            <span className="text-gray-600 hidden sm:inline" aria-hidden="true">|</span>

            <div className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => setWeatherOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 text-gray-200 hover:text-white transition-colors py-1 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#E50914] rounded"
                aria-expanded={weatherOpen}
                aria-label="Select city weather"
              >
                {selectedCity.icon === 'sun' ? (
                  <Sun className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
                ) : (
                  <CloudSun className="w-3.5 h-3.5 text-sky-300" aria-hidden="true" />
                )}
                <span className="font-semibold tabular-nums">{selectedCity.temp}</span>
                <span>{selectedCity.city}</span>
                <ChevronDown className="w-3 h-3 text-gray-400" aria-hidden="true" />
              </button>

              {weatherOpen && (
                <div className="absolute left-0 top-full mt-1.5 w-48 bg-[#111827] border border-white/15 rounded-lg shadow-xl py-1.5 z-50">
                  {WEATHER_CITIES.map((w) => (
                    <button
                      key={w.city}
                      type="button"
                      onClick={() => {
                        setSelectedCity(w);
                        setWeatherOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-1.5 text-left text-xs transition-colors ${
                        w.city === selectedCity.city
                          ? 'bg-[#E50914] text-white font-semibold'
                          : 'text-gray-200 hover:bg-white/10'
                      }`}
                    >
                      <span>{w.city}</span>
                      <span className="font-mono tabular-nums">{w.temp}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right: Utility Links & Social Media Icons */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <div className="hidden sm:flex items-center gap-2.5 text-gray-300">
              <Link href="/about-us" className="hover:text-white transition-colors whitespace-nowrap">
                About Us
              </Link>
              <span className="text-gray-600" aria-hidden="true">|</span>
              <Link href="/contact-us" className="hover:text-white transition-colors whitespace-nowrap">
                Contact
              </Link>
              <span className="text-gray-600" aria-hidden="true">|</span>
              <Link href="/advertise" className="hover:text-white transition-colors whitespace-nowrap">
                Advertise
              </Link>
            </div>

            <div className="flex items-center gap-2.5 text-gray-300">
              <a
                href={SITE_INFO.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="hover:text-[#FF0000] transition-colors p-0.5"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                </svg>
              </a>
              <a
                href={SITE_INFO.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="hover:text-[#1877F2] transition-colors p-0.5"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13.5 22v-8.8h3l.4-3.4h-3.4V7.6c0-1 .3-1.7 1.7-1.7h1.8V2.8c-.3 0-1.4-.1-2.7-.1-2.7 0-4.5 1.6-4.5 4.6v2.5H7v3.4h2.8V22h3.7z" />
                </svg>
              </a>
              <a
                href={SITE_INFO.social.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="hover:text-white transition-colors p-0.5"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href={SITE_INFO.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:text-[#E1306C] transition-colors p-0.5"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1.1.4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.9c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1.1.4-2.2.4-1.3.1-1.6.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.2-2.2-.4a3.9 3.9 0 0 1-1.4-.9 3.9 3.9 0 0 1-.9-1.4c-.2-.4-.4-1.1-.4-2.2-.1-1.3-.1-1.6-.1-4.9s0-3.6.1-4.9c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1.1-.4 2.2-.4 1.3-.1 1.6-.1 4.9-.1zm0 3.6a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zm0 10.2a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z" />
                </svg>
              </a>
              <a
                href={SITE_INFO.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:text-[#0A66C2] transition-colors p-0.5"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 2. MAIN BRANDING AREA & ANIMATED NEWSROOM PROMO BANNER */}
      <div className="bg-white py-3.5">
        <div className="twd-container flex flex-col lg:flex-row items-center justify-between gap-4">
          <BrandLogo variant="light" />

          {/* Wide Animated Newsroom Promotional Banner */}
          <div className="relative w-full lg:w-[660px] xl:w-[730px] h-[74px] sm:h-[82px] rounded-xl overflow-hidden bg-gradient-to-r from-[#0B2D7A] via-[#0E3996] to-[#132248] shadow-md flex items-center justify-between px-4 sm:px-6 border border-blue-900/30">
            {/* Animated Ambient Blue Glow */}
            <div
              className="pointer-events-none absolute -left-8 top-1/2 -translate-y-1/2 w-36 h-36 rounded-full bg-sky-400/30 blur-2xl animate-twd-glow"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute right-24 top-0 w-40 h-full bg-gradient-to-r from-transparent via-sky-300/10 to-transparent skew-x-[-20deg]"
              aria-hidden="true"
            />

            {/* Left Animated 3D Wireframe Globe */}
            <div className="relative z-10 hidden sm:flex items-center justify-center w-16 h-16 shrink-0">
              <svg
                viewBox="0 0 80 80"
                className="w-16 h-16 text-sky-300 drop-shadow-[0_0_12px_rgba(56,189,248,0.6)] animate-twd-globe"
                aria-hidden="true"
              >
                <circle cx="40" cy="40" r="30" fill="rgba(56,189,248,0.14)" stroke="currentColor" strokeWidth="1.6" />
                <ellipse cx="40" cy="40" rx="16" ry="30" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.85" />
                <ellipse cx="40" cy="40" rx="30" ry="12" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.85" />
                <line x1="10" y1="40" x2="70" y2="40" stroke="currentColor" strokeWidth="1" opacity="0.7" />
                <line x1="40" y1="10" x2="40" y2="70" stroke="currentColor" strokeWidth="1" opacity="0.7" />
                <circle cx="40" cy="40" r="36" fill="none" stroke="#38BDF8" strokeWidth="1" strokeDasharray="6 6" opacity="0.6" />
              </svg>
            </div>

            {/* Center Headline Copy */}
            <div className="relative z-10 flex-1 sm:px-3 min-w-0">
              <p className="font-display font-extrabold text-white text-base sm:text-[21px] leading-tight tracking-tight truncate">
                Trusted News
              </p>
              <p className="font-display font-extrabold text-[#FACC15] text-sm sm:text-[20px] leading-tight tracking-tight truncate">
                For a Better Tomorrow
              </p>
            </div>

            {/* Right CTA + Broadcast Camera Visual */}
            <div className="relative z-10 flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={scrollToNewsletter}
                className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-full bg-[#E50914] hover:bg-[#B70C10] text-white font-display font-bold text-xs sm:text-[13px] shadow-md transition-all duration-150 hover:scale-[1.03] whitespace-nowrap"
              >
                <span>Stay Informed</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>

              {/* Broadcast Studio Camera Graphic */}
              <div
                className="hidden md:flex items-center justify-center w-14 h-14 rounded-lg bg-white/10 border border-white/15 backdrop-blur-sm"
                aria-hidden="true"
              >
                <Video className="w-7 h-7 text-sky-200" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. STICKY PRIMARY NAVIGATION BAR */}
      <div
        style={scrolled ? { top: salesBarHeight } : undefined}
        className={`w-full transition-all duration-200 ${
          scrolled
            ? 'fixed left-0 right-0 z-50 bg-white/95 backdrop-blur-md py-2 shadow-md'
            : 'pb-3 bg-white'
        }`}
      >
        <div className="twd-container">
          <nav
            aria-label="Primary news categories"
            className="bg-[#111827] text-white rounded-xl shadow-md flex items-center justify-between h-12 px-1.5 sm:px-0 overflow-visible"
          >
            {/* Mobile Menu Button */}
            <div className="flex items-center lg:hidden pl-1">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-white hover:bg-white/10 transition-colors"
                aria-label="Open navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                <Menu className="w-5 h-5" />
              </button>
              <Link
                href="/"
                className="ml-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#E50914] text-white font-display font-bold text-xs"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Home</span>
              </Link>
            </div>

            {/* Desktop Primary Links */}
            <ul className="hidden lg:flex items-center h-full flex-1">
              {/* Active Red Home Tab */}
              <li className="h-full shrink-0">
                <Link
                  href="/"
                  className={`inline-flex items-center gap-2 h-full px-5 rounded-l-xl font-display font-bold text-sm transition-colors whitespace-nowrap ${
                    pathname === '/'
                      ? 'bg-[#E50914] text-white'
                      : 'bg-[#E50914]/90 hover:bg-[#E50914] text-white'
                  }`}
                >
                  <Home className="w-4 h-4" aria-hidden="true" />
                  <span>Home</span>
                </Link>
              </li>

              {/* 8 Category Dropdown Items */}
              {CATEGORIES.map((cat) => {
                const isActive = pathname === `/category/${cat.slug}`;
                const isOpen = openDropdown === cat.slug;
                return (
                  <li
                    key={cat.slug}
                    className="relative h-full flex items-center"
                    onMouseEnter={() => setOpenDropdown(cat.slug)}
                    onMouseLeave={() => setOpenDropdown(null)}
                  >
                    <Link
                      href={`/category/${cat.slug}`}
                      className={`inline-flex items-center gap-1 h-full px-3 xl:px-4 text-[13.5px] font-display font-semibold whitespace-nowrap transition-colors ${
                        isActive
                          ? 'text-white bg-white/15'
                          : 'text-gray-200 hover:text-white hover:bg-white/10'
                      }`}
                    >
                      <span>{cat.name}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 opacity-70 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </Link>

                    {/* Dropdown Panel */}
                    {isOpen && (
                      <div className="absolute left-0 top-full pt-1 w-52 z-50">
                        <div className="bg-[#111827] border border-white/15 rounded-xl shadow-2xl py-2 overflow-hidden">
                          <div className="px-3.5 py-1.5 text-[11px] font-mono uppercase tracking-wider text-gray-400 border-b border-white/10">
                            {cat.name} Desk
                          </div>
                          <Link
                            href={`/category/${cat.slug}`}
                            className="block px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#E50914] transition-colors"
                          >
                            All {cat.name} News
                          </Link>
                          {cat.subtopics.map((topic) => (
                            <Link
                              key={topic}
                              href={`/search?q=${encodeURIComponent(topic)}`}
                              className="block px-3.5 py-2 text-xs text-gray-300 hover:bg-white/10 hover:text-white transition-colors"
                            >
                              {topic}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>

            {/* Red Search Button on Right Edge */}
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center justify-center w-11 lg:w-12 h-10 lg:h-full rounded-lg lg:rounded-none lg:rounded-r-xl bg-[#E50914] hover:bg-[#B70C10] text-white transition-colors shrink-0"
              aria-label="Search articles"
            >
              <Search className="w-5 h-5" />
            </button>
          </nav>
        </div>
      </div>

      {/* SEARCH MODAL */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-[70] bg-[#090D18]/80 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Search The-Wire-Desk"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSearchOpen(false);
          }}
        >
          <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden animate-twd-slide-up">
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#111827] text-white">
              <span className="font-display font-bold text-sm">Search The-Wire-Desk</span>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="w-8 h-8 rounded-lg inline-flex items-center justify-center hover:bg-white/15 transition-colors"
                aria-label="Close search"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSearchSubmit} className="p-5">
              <div className="flex gap-2">
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search headlines, politics, business, AI, Super Eagles..."
                  className="flex-1 px-4 py-3 rounded-xl border border-gray-300 text-sm text-[#090D18] focus:outline-none focus:ring-2 focus:ring-[#E50914] focus:border-transparent"
                  required
                />
                <button type="submit" className="twd-btn-red px-5 py-3 rounded-xl">
                  <Search className="w-4 h-4" />
                  <span>Search</span>
                </button>
              </div>

              {/* Quick Topic Suggestions */}
              <div className="flex flex-wrap items-center gap-2 mt-3.5 text-xs text-gray-500">
                <span>Popular:</span>
                {['Nigeria', 'Lagos', 'Economy', 'AI', 'Super Eagles', 'Health'].map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      router.push(`/search?q=${encodeURIComponent(term)}`);
                    }}
                    className="text-[#111827] hover:text-[#E50914] font-medium underline underline-offset-2 transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>

              {/* Instant Live Results */}
              {liveMatches.length > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-200 space-y-2.5">
                  <p className="text-xs font-semibold text-gray-500">Instant Matches</p>
                  {liveMatches.map((post) => (
                    <Link
                      key={post.id}
                      href={`/post/${post.slug}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <img
                        src={post.thumbnail || post.featuredImage}
                        alt={post.title}
                        referrerPolicy="no-referrer"
                        className="w-16 h-11 rounded-md object-cover shrink-0 bg-gray-200"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="font-display font-bold text-sm text-[#090D18] truncate">
                          {post.title}
                        </p>
                        <div className="flex items-center gap-2 text-xs text-gray-500 mt-0.5">
                          <span className="capitalize font-medium text-[#E50914]">
                            {post.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {post.timeAgo}
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </form>
          </div>
        </div>
      )}

      {/* MOBILE DRAWER MENU */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-[70] bg-[#090D18]/75 backdrop-blur-sm lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileMenuOpen(false);
          }}
        >
          <div className="w-80 max-w-[85vw] h-full bg-[#090D18] text-white flex flex-col shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <BrandLogo variant="dark" compact />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="w-10 h-10 rounded-lg inline-flex items-center justify-center text-gray-300 hover:bg-white/10 hover:text-white"
                aria-label="Close mobile menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 border-b border-white/10">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const fd = new FormData(e.currentTarget);
                  const q = String(fd.get('q') || '').trim();
                  if (q) {
                    setMobileMenuOpen(false);
                    router.push(`/search?q=${encodeURIComponent(q)}`);
                  }
                }}
                className="flex gap-2"
              >
                <input
                  type="search"
                  name="q"
                  placeholder="Search news..."
                  className="flex-1 px-3 py-2 rounded-lg bg-white/10 text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#E50914]"
                  required
                />
                <button
                  type="submit"
                  className="px-3 py-2 rounded-lg bg-[#E50914] text-white font-semibold text-sm"
                  aria-label="Submit search"
                >
                  <Search className="w-4 h-4" />
                </button>
              </form>
            </div>

            <nav className="p-3 space-y-1 flex-1" aria-label="Mobile categories">
              <Link
                href="/"
                className="flex items-center gap-2.5 px-3 py-2.5 rounded-lg bg-[#E50914] text-white font-display font-bold text-sm"
              >
                <Home className="w-4 h-4" />
                <span>Home</span>
              </Link>
              <Link
                href="/latest-news"
                className="block px-3 py-2.5 rounded-lg text-gray-200 hover:bg-white/10 font-display font-semibold text-sm"
              >
                Latest News
              </Link>
              <Link
                href="/trending-news"
                className="block px-3 py-2.5 rounded-lg text-gray-200 hover:bg-white/10 font-display font-semibold text-sm"
              >
                Trending News
              </Link>

              <div className="pt-3 mt-3 border-t border-white/10">
                <p className="px-3 pb-1.5 text-[11px] font-mono uppercase tracking-wider text-gray-400">
                  Categories
                </p>
                {CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/category/${cat.slug}`}
                    className="flex items-center justify-between px-3 py-2.5 rounded-lg text-gray-200 hover:bg-white/10 text-sm font-medium"
                  >
                    <span>{cat.name}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-gray-500" />
                  </Link>
                ))}
              </div>

              <div className="pt-3 mt-3 border-t border-white/10 space-y-1">
                <p className="px-3 pb-1.5 text-[11px] font-mono uppercase tracking-wider text-gray-400">
                  Newsroom
                </p>
                <Link href="/about-us" className="block px-3 py-2 text-sm text-gray-300 hover:text-white">
                  About Us
                </Link>
                <Link href="/contact-us" className="block px-3 py-2 text-sm text-gray-300 hover:text-white">
                  Contact Us
                </Link>
                <Link href="/advertise" className="block px-3 py-2 text-sm text-gray-300 hover:text-white">
                  Advertise With Us
                </Link>
                <Link href="/editorial-policy" className="block px-3 py-2 text-sm text-gray-300 hover:text-white">
                  Editorial Policy
                </Link>
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}