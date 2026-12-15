import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight, Globe2, ShieldCheck, Eye, Users } from 'lucide-react';
import { AUTHORS } from '@/lib/data';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about The-Wire-Desk newsroom mission, editorial independence, and reporting bureaus.',
};

export default function AboutUsPage() {
  return (
    <div className="pb-14">
      <section className="bg-gradient-to-r from-[#090D18] via-[#111827] to-[#B70C10] text-white py-12 sm:py-16">
        <div className="twd-container">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-white/75 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-white font-semibold">About Us</span>
          </nav>
          <p className="font-mono text-xs uppercase tracking-widest text-[#FACC15] mb-2">
            Real News. Clearer View.
          </p>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white max-w-3xl mb-4">
            Independent Digital Journalism Built for Clarity and Trust
          </h1>
          <p className="text-sm sm:text-lg text-white/85 max-w-2xl leading-relaxed">
            The-Wire-Desk is a modern Nigerian and international news platform dedicated to
            accurate, context-rich coverage of politics, business, technology, health, world affairs,
            sports, entertainment, and contemporary living.
          </p>
        </div>
      </section>

      <div className="twd-container pt-10 space-y-10">
        {/* Core Newsroom Pillars */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: ShieldCheck,
              title: 'Verification First',
              body: 'Every dispatch is checked against primary documents, on-the-record interviews, and transparent editorial review.',
            },
            {
              icon: Eye,
              title: 'Clearer Context',
              body: 'We go beyond surface headlines to explain how national policies, markets, and technology affect everyday households.',
            },
            {
              icon: Globe2,
              title: 'Local Roots, Global Reach',
              body: 'Anchored in Lagos and Abuja with international contributors connecting West African developments to global affairs.',
            },
            {
              icon: Users,
              title: 'Public Accountability',
              body: 'Our newsroom operates under public editorial and corrections standards accessible to every reader.',
            },
          ].map(({ icon: Icon, title, body }) => (
            <div key={title} className="twd-card p-6">
              <Icon className="w-7 h-7 text-[#E50914] mb-3" aria-hidden="true" />
              <h2 className="font-display font-extrabold text-lg text-[#090D18] mb-2">{title}</h2>
              <p className="text-sm text-gray-600 leading-relaxed">{body}</p>
            </div>
          ))}
        </section>

        {/* Newsroom Team */}
        <section className="twd-card p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6 pb-4 border-b border-gray-200">
            <div>
              <h2 className="font-display font-extrabold text-2xl text-[#090D18]">
                Editorial Leadership &amp; Correspondents
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Explore profiles and recent reporting from our desk editors and beat correspondents.
              </p>
            </div>
            <Link href="/editorial-policy" className="text-xs font-display font-bold text-[#E50914] hover:underline">
              Read our Editorial Policy →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {AUTHORS.map((author) => (
              <Link
                key={author.id}
                href={`/author/${author.slug}`}
                className="group p-5 rounded-xl bg-[#F8FAFC] border border-gray-200 hover:border-[#E50914] transition-all flex flex-col"
              >
                <div className="flex items-center gap-3.5 mb-3">
                  <div
                    className="w-12 h-12 rounded-full text-white font-display font-extrabold text-sm flex items-center justify-center shrink-0"
                    style={{ backgroundColor: author.avatarColor }}
                  >
                    {author.initials}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display font-extrabold text-base text-[#090D18] group-hover:text-[#E50914] transition-colors truncate">
                      {author.name}
                    </h3>
                    <p className="text-xs font-medium text-gray-500 truncate">{author.role}</p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed flex-1">
                  {author.bio}
                </p>
                <span className="mt-3 text-xs font-display font-bold text-[#E50914]">
                  View Author Archive →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Call to Action Strip */}
        <section className="bg-[#111827] text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="font-display font-extrabold text-2xl text-white mb-1.5">
              Have a News Tip or Commercial Inquiry?
            </h2>
            <p className="text-sm text-gray-300 max-w-xl">
              Reach our newsroom editors directly or explore partnership opportunities across our digital channels.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link href="/contact-us" className="twd-btn-red px-5 py-2.5">
              Contact Newsroom
            </Link>
            <Link
              href="/advertise"
              className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-display font-bold text-xs sm:text-sm transition-colors"
            >
              Advertise With Us
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
