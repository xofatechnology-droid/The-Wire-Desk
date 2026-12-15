import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How The-Wire-Desk collects, safeguards, and handles reader data and privacy choices.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="pb-14">
      <section className="bg-[#090D18] text-white py-10">
        <div className="twd-container">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-gray-400 mb-3">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-white font-semibold">Privacy Policy</span>
          </nav>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
            Privacy Policy
          </h1>
          <p className="text-xs font-mono text-gray-400 mt-2">Last updated: December 2026</p>
        </div>
      </section>

      <div className="twd-container pt-8">
        <article className="twd-card p-6 sm:p-10 max-w-4xl space-y-6 text-sm sm:text-base text-gray-700 leading-relaxed">
          <section>
            <h2 className="font-display font-extrabold text-xl text-[#090D18] mb-2">
              1. Information We Collect
            </h2>
            <p>
              The-Wire-Desk collects only the information readers voluntarily provide—such as an
              email address for newsletter briefings, contact inquiries, or reader comments—alongside
              basic technical logs required to keep the website fast, secure, and accessible.
            </p>
          </section>

          <section>
            <h2 className="font-display font-extrabold text-xl text-[#090D18] mb-2">
              2. How We Use Reader Information
            </h2>
            <p>
              We use submitted information strictly to deliver requested newsletters, respond to
              reader messages, moderate community discussions, and maintain site reliability. We do
              not sell personal subscriber lists to third-party data brokers.
            </p>
          </section>

          <section>
            <h2 className="font-display font-extrabold text-xl text-[#090D18] mb-2">
              3. Cookies &amp; Preferences
            </h2>
            <p>
              Essential cookies and local preferences help preserve accessibility settings and
              improve page loading. Readers can manage or clear cookies through their browser settings
              at any time.
            </p>
          </section>

          <section>
            <h2 className="font-display font-extrabold text-xl text-[#090D18] mb-2">
              4. Data Rights &amp; Contact
            </h2>
            <p>
              You may request access to, correction of, or deletion of your subscriber information at
              any time by contacting our privacy officer via our{' '}
              <Link href="/contact-us" className="text-[#E50914] font-semibold hover:underline">
                Contact Page
              </Link>
              .
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
