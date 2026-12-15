import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Editorial Policy',
  description: 'The-Wire-Desk standards for journalistic independence, sourcing, fairness, and transparency.',
};

export default function EditorialPolicyPage() {
  return (
    <div className="pb-14">
      <section className="bg-[#090D18] text-white py-10">
        <div className="twd-container">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-gray-400 mb-3">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-white font-semibold">Editorial Policy</span>
          </nav>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
            Editorial Policy
          </h1>
          <p className="text-sm text-gray-300 mt-2 max-w-2xl">
            Our commitment to independent, verified, and fair journalism across every desk.
          </p>
        </div>
      </section>

      <div className="twd-container pt-8">
        <article className="twd-card p-6 sm:p-10 max-w-4xl space-y-6 text-sm sm:text-base text-gray-700 leading-relaxed">
          <section>
            <h2 className="font-display font-extrabold text-xl text-[#090D18] mb-2">
              1. Editorial Independence
            </h2>
            <p>
              The-Wire-Desk maintains a strict firewall between newsroom reporting and commercial
              operations. Advertisers, sponsors, and external stakeholders never influence news
              selection, headlines, or investigative conclusions.
            </p>
          </section>

          <section>
            <h2 className="font-display font-extrabold text-xl text-[#090D18] mb-2">
              2. Verification &amp; Sourcing
            </h2>
            <p>
              Reporters corroborate material claims through primary documentation, public records,
              or multiple independent sources. Anonymous sources are granted only when information is
              of clear public interest and the source faces genuine risk.
            </p>
          </section>

          <section>
            <h2 className="font-display font-extrabold text-xl text-[#090D18] mb-2">
              3. Fairness &amp; Right of Reply
            </h2>
            <p>
              Individuals, institutions, or organizations named critically in our coverage are given
              a fair and timely opportunity to respond prior to publication, and their responses are
              reflected accurately.
            </p>
          </section>

          <section>
            <h2 className="font-display font-extrabold text-xl text-[#090D18] mb-2">
              4. Clear Labeling of Opinion &amp; Sponsored Content
            </h2>
            <p>
              News reports, analysis pieces, opinion columns, and sponsored features are clearly
              distinguished in typography and labeling so readers always understand the nature of
              what they are reading.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
