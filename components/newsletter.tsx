'use client';

export function Newsletter() {
  return (
    <aside className="widget newsletter-widget">
      <h2 className="newsletter-title">Newsletter</h2>
      <p className="newsletter-subtitle">Get the latest Nigerian news delivered to your inbox.</p>
      <form className="newsletter-form" action="#" method="post">
        <input type="email" name="email" className="newsletter-input" placeholder="Enter your email address" required />
        <button type="submit" className="newsletter-btn">Subscribe</button>
      </form>
    </aside>
  );
}