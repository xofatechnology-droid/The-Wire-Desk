'use client';

import Link from 'next/link';

export function Footer() {
  const socials = [
    { key: 'facebook', url: 'https://facebook.com/', label: 'Facebook', icon: 'facebook' },
    { key: 'twitter', url: 'https://twitter.com/', label: 'Twitter', icon: 'twitter' },
    { key: 'instagram', url: 'https://instagram.com/', label: 'Instagram', icon: 'instagram' },
    { key: 'youtube', url: 'https://youtube.com/', label: 'YouTube', icon: 'youtube' },
  ];

  const quickLinks = [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about-us' },
    { label: 'Contact Us', href: '/contact-us' },
    { label: 'Advertise', href: '/advertise' },
    { label: 'Privacy Policy', href: '/privacy-policy' },
    { label: 'Terms of Use', href: '/terms-conditions' },
    { label: 'Editorial Policy', href: '/editorial-policy' },
    { label: 'Corrections Policy', href: '/corrections-policy' },
  ];

  const categories = [
    'Politics',
    'Business',
    'Technology',
    'Health',
    'World',
    'Sports',
    'Entertainment',
    'Lifestyle',
  ];

  const contactItems = [
    { icon: '📞', text: '+234 800 123 4567' },
    { icon: '✉️', text: 'newsroom@thewire-desk.com.ng' },
    { icon: '📍', text: '15 Awolowo Road, Ikoyi, Lagos' },
  ];

  return (
    <footer className="site-footer" id="site-footer">
      <div className="footer-top">
        <div className="container-custom">
          <div className="footer-grid">
            <div className="footer-col footer-brand">
              <svg className="logo-img" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <circle cx="24" cy="24" r="20" stroke="#E50914" strokeWidth="3" fill="none" />
                <path d="M24 8L20 20L28 20L24 8Z" fill="#E50914" />
                <path d="M14 28L24 28L24 40L14 40Z" fill="#E50914" />
                <path d="M34 28L24 28L24 40L34 40Z" fill="#E50914" />
              </svg>
              <div className="footer-brand-text">
                <span className="footer-logo">The-Wire-<span className="desk">Desk</span></span>
                <p className="footer-tagline">Real News. Clearer View.</p>
              </div>
              <p className="footer-desc">
                Nigeria's trusted source for breaking news, politics, business, technology, and in-depth analysis from Lagos, Abuja, and beyond.
              </p>

              <div className="footer-newsletter">
                <form action="#" method="post">
                  <input type="email" name="email" placeholder="you@email.com" required />
                  <button type="submit">Subscribe</button>
                </form>
              </div>

              <div className="footer-social">
                {socials.map((s) => (
                  <a key={s.key} href={s.url} target="_blank" rel="noopener" className="social-icon" aria-label={s.label}>
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" dangerouslySetInnerHTML={{ __html: getSocialIcon(s.icon) }} />
                  </a>
                ))}
              </div>
            </div>

            <div className="footer-col footer-links-col">
              <h2 className="footer-heading">Quick Links</h2>
              <ul className="footer-links">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col footer-categories">
              <h2 className="footer-heading">News Categories</h2>
              <ul className="footer-links">
                {categories.map((cat) => (
                  <li key={cat}>
                    <Link href={`/category/${cat.toLowerCase()}`}>{cat}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="footer-col footer-contact">
              <h2 className="footer-heading">Contact Us</h2>
              {contactItems.map((item) => (
                <div key={item.text} className="contact-item">
                  <strong>{item.icon}</strong>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container-custom">
          <div className="footer-copy">
            <p>&copy; {new Date().getFullYear()} The-Wire-Desk. All rights reserved.</p>
            <p className="footer-slogan">Nigeria's Independent News Voice.</p>
          </div>
          <nav className="footer-nav">
            <Link href="/">Home</Link>
            <Link href="/about-us">About Us</Link>
            <Link href="/contact-us">Contact</Link>
            <Link href="/advertise">Advertise</Link>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-conditions">Terms of Use</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}

function getSocialIcon(key: string): string {
  const icons: Record<string, string> = {
    facebook: '<path d="M12 2.04C6.5 2.04 2 6.53 2 12.06c0 5.22 4.07 9.53 9.26 9.95.68.09.84-.25.84-.56v-3.14c-3.28.58-3.96-1.21-3.96-1.21-.52-1.23-1.28-1.48-1.28-1.48-1-.68.07-.67.07-.67 1.25.09.92 1.22 1.22 1.22 1.22 2.04 2.99 4.82 2.12 6.56 1.64.37-.97.62-1.95 1.02-2.85-2.6-.27-5.34-1.3-5.34-6.08 0-1.34.47-2.43 1.24-3.29-.12-.32-.58-1.61.1-3.37 0 0 1-.32 3.24 1.21.96-.27 1.98-.41 3-.44 1.06.03 2.04.25 3 .44 2.24-1.53 3.24-1.21 3.24-1.21.68 1.76.22 3.05.1 3.37.77.86 1.24 1.95 1.24 3.29 0 4.78-2.74 5.81-5.34 6.08.41.38.64.9.64 1.47v3.9c0 .31.15.66.83.55 5.21-.42 9.26-4.73 9.26-9.95 0-5.53-4.49-10.02-10-10.02z"/>',
    twitter: '<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231z"/>',
    instagram: '<path d="M12 2.16C6.17 2.16 2 6.33 2 12.16s4.17 10 10 10 10-4.17 10-10S17.83 2.16 12 2.16zm0 1.84h.02c4.51 0 8.17 3.66 8.17 8.17s-3.66 8.17-8.17 8.17c-4.51 0-8.17-3.66-8.17-8.17S7.49 4 12 4zM12 7.05c-2.8 0-5 2.2-5 5s2.2 5 5 5 5-2.2 5-5-2.2-5-5-5zm0 8.18c-1.76 0-3.2-1.44-3.2-3.2s1.44-3.2 3.2-3.2 3.2 1.44 3.2 3.2-1.44 3.2-3.2 3.2z"/>',
    youtube: '<path d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6zm-2 0l-8 5-8-5V6L4 6c0 .55.45 1 1 1h14c.55 0 1-.45 1-1z"/>',
  };
  return icons[key] || icons.facebook;
}