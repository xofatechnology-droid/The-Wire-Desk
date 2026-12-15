import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description: 'Terms of use governing access to The-Wire-Desk digital news platform and services.',
};

export default function TermsConditionsPage() {
  return (
    <div className="pb-14">
      <section className="bg-[#090D18] text-white py-10">
        <div className="twd-container">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-gray-400 mb-3">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-white font-semibold">Terms and Conditions</span>
          </nav>
          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-white">
            Terms and Conditions
          </h1>
          <p className="text-xs font-mono text-gray-400 mt-2">Effective: December 2026</p>
        </div>
      </section>

      <div className="twd-container pt-8">
        <article className="twd-card p-6 sm:p-10 max-w-4xl space-y-6 text-sm sm:text-base text-gray-700 leading-relaxed">
          <section>
            <h2 className="font-display font-extrabold text-xl text-[#090D18] mb-2">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or reading The-Wire-Desk, you agree to comply with these Terms and
              Conditions and all applicable laws governing digital publishing and intellectual property.
            </p>
          </section>

          <section>
            <h2 className="font-display font-extrabold text-xl text-[#090D18] mb-2">
              2. Intellectual Property &amp; Attribution
            </h2>
            <p>
              All original articles, graphics, headlines, audio, and design elements published on
              The-Wire-Desk remain the intellectual property of The-Wire-Desk or its licensed
              contributors. Brief quotations with clear attribution and a link back to the original
              report are permitted; full republication requires written permission.
            </p>
          </section>

          <section>
            <h2 className="font-display font-extrabold text-xl text-[#090D18] mb-2">
              3. Reader Comments &amp; Conduct
            </h2>
            <p>
              Community discussions must remain constructive, lawful, and free from harassment,
              defamation, hate speech, or spam. Editors reserve the right to moderate or remove
              submissions that violate community standards.
            </p>
          </section>

          <section>
            <h2 className="font-display font-extrabold text-xl text-[#090D18] mb-2">
              4. Demonstration Content Notice
            </h2>
            <p>
              Sample articles displayed in this platform demonstration environment are illustrative
              placeholders designed to showcase layout and functionality and are not verified
              real-world reporting.
            </p>
          </section>
        </article>
      </div>
    </div>
  );
}
