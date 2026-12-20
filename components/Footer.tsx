'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowUp, Mail, MapPin, Phone, CheckCircle2 } from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { CATEGORIES } from '@/lib/data';
import { MARKETPLACE_HOME_URL, MARKETPLACE_PRODUCT_URL, SITE_INFO } from '@/lib/site-info';

export function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    try {
      const res = await fetch('/api/customers/subscribers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setSubscribed(true);
        setEmail('');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#090D18] text-gray-300 mt-10 border-t border-white/10" id="site-footer">
      <div className="twd-container pt-10 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 items-start">
          {/* Column 1: Brand, Tagline & Description */}
          <div className="lg:col-span-4 lg:pr-6 lg:border-r lg:border-white/10">
            <BrandLogo variant="dark" />
            <p className="text-xs sm:text-sm text-gray-400 leading-relaxed mt-3.5 max-w-sm">
              {SITE_INFO.brand.description}
            </p>

            {/* Footer Newsletter */}
            <form onSubmit={handleSubscribe} className="mt-4 max-w-sm">
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Subscribe to our daily briefing
              </label>
              {subscribed ? (
                <div className="flex items-center gap-2 text-emerald-400 text-xs font-medium py-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>Thank you! You are subscribed to {SITE_INFO.brand.siteTitle} Daily Briefing.</span>
                </div>
              ) : (
                <div className="flex gap-2">
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email for daily briefings"
                    required
                    className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-white/10 border border-white/15 text-xs text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#E50914]"
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-3.5 py-2 rounded-lg bg-[#E50914] hover:bg-[#B70C10] text-white font-display font-bold text-xs transition-colors whitespace-nowrap disabled:opacity-60"
                  >
                    {submitting ? 'Saving...' : 'Subscribe'}
                  </button>
                </div>
              )}
            </form>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-3 lg:px-2 lg:border-r lg:border-white/10">
            <h2 className="font-display font-bold text-sm text-white mb-3">Quick Links</h2>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-gray-300">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/about-us" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/contact-us" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link href="/advertise" className="hover:text-white transition-colors">Advertise</Link></li>
              <li><Link href="/latest-news" className="hover:text-white transition-colors">Latest News</Link></li>
              <li><Link href="/trending-news" className="hover:text-white transition-colors">Trending</Link></li>
              <li><Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms-conditions" className="hover:text-white transition-colors">Terms of Use</Link></li>
              <li><Link href="/editorial-policy" className="hover:text-white transition-colors">Editorial Policy</Link></li>
              <li><Link href="/corrections-policy" className="hover:text-white transition-colors">Corrections</Link></li>
              <li>
                <a
                  href={MARKETPLACE_PRODUCT_URL}
                  className="wiredesk-footer-mp-link hover:underline transition-colors"
                >
                  Marketplace
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: News Categories */}
          <div className="lg:col-span-2 lg:px-2 lg:border-r lg:border-white/10">
            <h2 className="font-display font-bold text-sm text-white mb-3">Categories</h2>
            <ul className="grid grid-cols-2 lg:grid-cols-1 gap-y-1.5 text-xs text-gray-300">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/category/${cat.slug}`}
                    className="hover:text-white transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Follow Us, Contact & Copyright */}
          <div className="lg:col-span-3 flex flex-col justify-between gap-4">
            <div>
              <h2 className="font-display font-bold text-sm text-white mb-3">Follow Us</h2>
              <div className="flex items-center gap-2.5">
                <a
                  href={SITE_INFO.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                  className="w-8 h-8 rounded-md bg-[#E50914] text-white inline-flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
                  </svg>
                </a>
                <a
                  href={SITE_INFO.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="w-8 h-8 rounded-md bg-[#1877F2] text-white inline-flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M13.5 22v-8.8h3l.4-3.4h-3.4V7.6c0-1 .3-1.7 1.7-1.7h1.8V2.8c-.3 0-1.4-.1-2.7-.1-2.7 0-4.5 1.6-4.5 4.6v2.5H7v3.4h2.8V22h3.7z" />
                  </svg>
                </a>
                <a
                  href={SITE_INFO.social.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                  className="w-8 h-8 rounded-md bg-[#1F2937] text-white inline-flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
                <a
                  href={SITE_INFO.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-8 h-8 rounded-md bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white inline-flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1.1.4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.9c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1.1.4-2.2.4-1.3.1-1.6.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.8-.2-2.2-.4a3.9 3.9 0 0 1-1.4-.9 3.9 3.9 0 0 1-.9-1.4c-.2-.4-.4-1.1-.4-2.2-.1-1.3-.1-1.6-.1-4.9s0-3.6.1-4.9c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1.1-.4 2.2-.4 1.3-.1 1.6-.1 4.9-.1zm0 3.6a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zm0 10.2a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z" />
                  </svg>
                </a>
                <a
                  href={SITE_INFO.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-8 h-8 rounded-md bg-[#0A66C2] text-white inline-flex items-center justify-center hover:scale-105 transition-transform"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>
              </div>

              <div className="mt-4 space-y-2 text-xs text-gray-400">
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#E50914] shrink-0" />
                  <span>{SITE_INFO.contact.summaryLocation}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-[18px] h-[18px] text-[#E50914] shrink-0" />
                  <a
                    href={`mailto:${SITE_INFO.contact.email}`}
                    className="text-base sm:text-[17px] font-normal text-white hover:text-[#ff6b72] transition-colors break-all"
                  >
                    {SITE_INFO.contact.email}
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="w-[18px] h-[18px] text-[#E50914] shrink-0" />
                  <a
                    href={`tel:${SITE_INFO.contact.phone.replace(/[^\d+]/g, '')}`}
                    className="text-base sm:text-[17px] font-normal text-white hover:text-[#ff6b72] transition-colors"
                  >
                    {SITE_INFO.contact.phone}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* XOFA Marketplace & Sales Strip */}
        <div className="border-y border-white/15 bg-[#111827]/90 rounded-xl px-5 py-4 mt-8 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-5">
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

          <div className="flex flex-wrap items-center justify-center gap-3">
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

        {/* Bottom Copyright Bar + Back to Top */}
        <div className="mt-6 pt-5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <div>
            <p>© {new Date().getFullYear()} {SITE_INFO.brand.siteTitle}. All rights reserved.</p>
            <p className="text-gray-500 mt-0.5">{SITE_INFO.brand.footerTagline}</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-conditions" className="hover:text-white transition-colors">
              Terms of Use
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              className="w-9 h-9 rounded-lg bg-[#E50914] hover:bg-[#B70C10] text-white inline-flex items-center justify-center shadow-md transition-all hover:-translate-y-0.5"
              aria-label="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}