import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Corrections Policy',
  description: 'How The-Wire-Desk handles corrections, clarifications, and factual updates transparently.',
};

export default function CorrectionsPolicyPage() {
  return (
    <div className="pb-14">
      <section className="bg-[#090D18] text-white py-10">
        <div className="twd-container">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-gray-400 mb-3">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-white font-semibold">Corrections Policy</span>
          </nav>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
            Corrections Policy
          </h1>
          <p className="text-sm text-gray-300 mt-2 max-w-2xl">
            Transparency and accountability when errors occur.
          </p>
        </div>
      </section>

      <div className="twd-container pt-8">
        <article className="twd-card p-6 sm:p-10 max-w-4xl space-y-6 text-sm sm:text-base text-gray-700 leading-relaxed">
          <section>
            <h2 className="font-display font-extrabold text-xl text-[#090D18] mb-2">
              1. Prompt, Visible Corrections
            </h2>
            <p>
              When The-Wire-Desk publishes a factual error—whether in a name, date, figure, quote, or
              caption—we correct the report promptly and append a clear editor&apos;s note specifying
              what was changed and when the update was made.
            </p>
          </section>

          <section>
            <h2 className="font-display font-extrabold text-xl text-[#090D18] mb-2">
              2. Clarifications vs. Substantive Corrections
            </h2>
            <p>
              Minor typographical or formatting fixes that do not alter meaning are updated silently.
              Any correction affecting factual accuracy or reader interpretation receives a visible
              correction notice at the foot of the article.
            </p>
          </section>

          <section>
            <h2 className="font-display font-extrabold text-xl text-[#090D18] mb-2">
              3. How to Flag an Error
            </h2>
            <p>
              Readers who spot a potential inaccuracy are encouraged to email{' '}
              <strong>corrections@the-wire-desk.example</strong> or submit the article URL through our{' '}
              <Link href="/contact-us" className="text-[#E50914] font-semibold hover:underline">
                Contact Form
              </Link>{' '}
              selecting &ldquo;Corrections &amp; Standards&rdquo;.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
