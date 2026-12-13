'use client';

'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const socials = [
    { key: 'facebook', url: 'https://facebook.com/', label: 'Facebook', icon: 'facebook' },
    { key: 'twitter', url: 'https://twitter.com/', label: 'Twitter', icon: 'twitter' },
    { key: 'instagram', url: 'https://instagram.com/', label: 'Instagram', icon: 'instagram' },
    { key: 'youtube', url: 'https://youtube.com/', label: 'YouTube', icon: 'youtube' },
  ];

  return (
    <header className="site-header" id="site-header">
      <div className="top-bar">
        <div className="container-custom">
          <div className="top-bar-left">
            <div className="top-bar-item top-bar-date">Mon, Dec 14, 2026</div>
            <div className="top-bar-item top-bar-weather">
              <span className="weather-icon">☀️</span>
              <span className="weather-temp">32°C Lagos</span>
            </div>
          </div>
          <div className="top-bar-right">
            <Link href="/about-us" className="top-bar-link">About Us</Link>
            <Link href="/contact-us" className="top-bar-link">Contact</Link>
            <Link href="/advertise" className="top-bar-link">Advertise</Link>
            <div className="top-bar-social">
              {socials.map((s) => (
                <a key={s.key} href={s.url} target="_blank" rel="noopener" className="social-icon" aria-label={s.label}>
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" dangerouslySetInnerHTML={{ __html: getSocialIcon(s.icon) }} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="main-branding">
        <div className="container-custom">
          <div className="logo">
            <svg className="logo-img" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <circle cx="24" cy="24" r="20" stroke="#E50914" strokeWidth="3" fill="none" />
              <path d="M24 8L20 20L28 20L24 8Z" fill="#E50914" />
              <path d="M14 28L24 28L24 40L14 40Z" fill="#E50914" />
              <path d="M34 28L24 28L24 40L34 40Z" fill="#E50914" />
            </svg>
            <div className="logo-text">
              <span className="word">The-Wire-</span>
              <span className="desk">Desk</span>
            </div>
            <div className="logo-tagline">Real News. Clearer View.</div>
          </div>

          <div className="promo-banner">
            <div className="promo-globe"></div>
            <div className="promo-text">
              Trusted News <span className="promo-highlight">For a Better Tomorrow</span>
            </div>
            <Link href="/newsletter" className="promo-cta">Stay Informed →</Link>
          </div>
        </div>
      </div>

      <nav
        className={`main-nav ${scrolled ? 'scrolled' : ''}`}
        aria-label="Main navigation"
      >
        <div className="container nav-container">
          <button
            className="mobile-menu-toggle"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
              <path d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z" />
            </svg>
          </button>

          <ul className="nav-menu" id="primary-nav">
            <li className="nav-item">
              <Link href="/" className="nav-link"><span>Home</span></Link>
            </li>
            <li className="nav-item has-dropdown">
              <Link href="/category/politics" className="nav-link">
                <span>Politics</span><span className="dropdown-arrow"></span>
              </Link>
              <ul className="dropdown">
                <li><Link href="/category/politics">National Assembly</Link></li>
                <li><Link href="/category/politics">Presidency</Link></li>
                <li><Link href="/category/politics">Governance</Link></li>
              </ul>
            </li>
            <li className="nav-item has-dropdown">
              <Link href="/category/business" className="nav-link">
                <span>Business</span><span className="dropdown-arrow"></span>
              </Link>
              <ul className="dropdown">
                <li><Link href="/category/business">Naira & Markets</Link></li>
                <li><Link href="/category/business">Oil & Gas</Link></li>
                <li><Link href="/category/business">Banking</Link></li>
              </ul>
            </li>
            <li className="nav-item has-dropdown">
              <Link href="/category/technology" className="nav-link">
                <span>Technology</span><span className="dropdown-arrow"></span>
              </Link>
              <ul className="dropdown">
                <li><Link href="/category/technology">AI & Innovation</Link></li>
                <li><Link href="/category/technology">Fintech</Link></li>
                <li><Link href="/category/technology">Telecom</Link></li>
              </ul>
            </li>
            <li className="nav-item">
              <Link href="/category/health" className="nav-link"><span>Health</span></Link>
            </li>
            <li className="nav-item">
              <Link href="/category/world" className="nav-link"><span>World</span></Link>
            </li>
            <li className="nav-item">
              <Link href="/category/entertainment" className="nav-link"><span>Entertainment</span></Link>
            </li>
            <li className="nav-item">
              <Link href="/category/sports" className="nav-link"><span>Sports</span></Link>
            </li>
            <li className="nav-item">
              <Link href="/category/lifestyle" className="nav-link"><span>Lifestyle</span></Link>
            </li>
          </ul>

          <div className="nav-actions">
            <button
              className="search-toggle"
              aria-label="Search"
              id="search-toggle"
              onClick={() => setSearchOpen(true)}
            >
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      <div className={`search-modal ${searchOpen ? 'active' : ''}`} id="search-modal">
        <div className="search-modal-content">
          <button className="search-close" id="search-close" aria-label="Close search" onClick={() => setSearchOpen(false)}>
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <form role="search" method="get" action="/search">
            <label className="sr-only">Search</label>
            <input type="search" name="q" placeholder="Search news &hellip;" required />
            <button type="submit" className="search-submit">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
            </button>
          </form>
        </div>
      </div>

      <div className={`mobile-menu ${mobileMenuOpen ? 'active' : ''}`} id="mobile-menu">
        <button className="mobile-close" id="mobile-close" aria-label="Close menu" onClick={() => setMobileMenuOpen(false)}>
          <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
        <ul className="mobile-nav-menu" id="mobile-nav">
          <li className="mobile-nav-item"><Link href="/" className="mobile-nav-link">Home</Link></li>
          <li className="mobile-nav-item"><Link href="/category/politics" className="mobile-nav-link">Politics</Link></li>
          <li className="mobile-nav-item"><Link href="/category/business" className="mobile-nav-link">Business</Link></li>
          <li className="mobile-nav-item"><Link href="/category/technology" className="mobile-nav-link">Technology</Link></li>
          <li className="mobile-nav-item"><Link href="/category/health" className="mobile-nav-link">Health</Link></li>
          <li className="mobile-nav-item"><Link href="/category/world" className="mobile-nav-link">World</Link></li>
          <li className="mobile-nav-item"><Link href="/category/entertainment" className="mobile-nav-link">Entertainment</Link></li>
          <li className="mobile-nav-item"><Link href="/category/sports" className="mobile-nav-link">Sports</Link></li>
          <li className="mobile-nav-item"><Link href="/category/lifestyle" className="mobile-nav-link">Lifestyle</Link></li>
        </ul>
      </div>
    </header>
  );
}

function getSocialIcon(key: string): string {
  const icons: Record<string, string> = {
    facebook: '<path d="M12 2.04C6.5 2.04 2 6.53 2 12.06c0 5.22 4.07 9.53 9.26 9.95.68.09.84-.25.84-.56v-3.14c-3.28.58-3.96-1.21-3.96-1.21-.52-1.23-1.28-1.48-1.28-1.48-1-.68.07-.67.07-.67 1.25.09.92 1.22 1.22 1.22 1.22 2.04 2.99 4.82 2.12 6.56 1.64.37-.97.62-1.95 1.02-2.85-2.6-.27-5.34-1.3-5.34-6.08 0-1.34.47-2.43 1.24-3.29-.12-.32-.58-1.61.1-3.37 0 0 1-.32 3.24 1.21.96-.27 1.98-.41 3-.44 1.06.03 2.04.25 3 .44 2.24-1.53 3.24-1.21 3.24-1.21.68 1.76.22 3.05.1 3.37.77.86 1.24 1.95 1.24 3.29 0 4.78-2.74 5.81-5.34 6.08.41.38.64.9.64 1.47v3.9c0 .31.15.66.83.55 5.21-.42 9.26-4.73 9.26-9.95 0-5.53-4.49-10.02-10-10.02z"/>',
    twitter: '<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231z"/>',
    instagram: '<path d="M12 2.16C6.17 2.16 2 6.33 2 12.16s4.17 10 10 10 10-4.17 10-10S17.83 2.16 12 2.16zm0 1.84h.02c4.51 0 8.17 3.66 8.17 8.17s-3.66 8.17-8.17 8.17c-4.51 0-8.17-3.66-8.17-8.17S7.49 4 12 4zM12 7.05c-2.8 0-5 2.2-5 5s2.2 5 5 5 5-2.2 5-5-2.2-5-5-5zm0 8.18c-1.76 0-3.2-1.44-3.2-3.2s1.44-3.2 3.2-3.2 3.2 1.44 3.2 3.2-1.44 3.2-3.2 3.2z"/>',
    youtube: '<path d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6zm-2 0l-8 5-8-5V6L4 6c0 .55.45 1 1 1h14c.55 0 1-.45 1-1z"/>',
    linkedin: '<path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.784 1.764-1.75 1.764zm13.5 12.268H9v-4.669c0-2.064 1.5-3.729 3.5-3.729s3.5 1.665 3.5 3.729zm-3.5-13.324c-1.75 0-3.175 1.083-3.175 2.475v2.843h-3V9h2.678c.316-.579.962-1.01 1.75-1.01 1.19 0 1.843.695 1.843 1.691v2.25H12v4.127h3v-4.127c0-1.095-.743-1.69-1.843-1.69z"/>',
  };
  return icons[key] || icons.facebook;
}