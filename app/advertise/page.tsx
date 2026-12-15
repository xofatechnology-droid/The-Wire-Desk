'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronRight, Megaphone, BarChart3, Mail, MonitorPlay, CheckCircle2 } from 'lucide-react';
import { SITE_INFO } from '@/lib/site-info';

const PLACEMENT_ICONS = {
  monitor: MonitorPlay,
  chart: BarChart3,
  mail: Mail,
  megaphone: Megaphone,
} as const;

export default function AdvertisePage() {
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [format, setFormat] = useState(SITE_INFO.advertise.formats[0] ?? 'Homepage Leaderboard & Promo Banner');
  const [notes, setNotes] = useState('');
  const [sent, setSent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !email.trim()) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch('/api/customers/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'advertise',
          name: company,
          email,
          category: format,
          message: notes,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || 'Could not submit inquiry. Please verify your email.');
        return;
      }
      setSent(true);
      setCompany('');
      setEmail('');
      setNotes('');
    } catch {
      setError('Network error while submitting request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pb-14">
      <section className="bg-gradient-to-r from-[#090D18] via-[#111827] to-[#155EEF] text-white py-12 sm:py-16">
        <div className="twd-container">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-white/75 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-white font-semibold">Advertise With Us</span>
          </nav>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white max-w-3xl mb-3">
            {SITE_INFO.advertise.headline}
          </h1>
          <p className="text-sm sm:text-lg text-white/85 max-w-2xl leading-relaxed">
            {SITE_INFO.advertise.lead}
          </p>
        </div>
      </section>

      <div className="twd-container pt-10 space-y-10">
        {/* Placement Options */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SITE_INFO.advertise.placements.map(({ icon, title, desc }) => {
            const Icon = PLACEMENT_ICONS[icon];
            return (
              <div key={title} className="twd-card p-6">
                <Icon className="w-7 h-7 text-[#155EEF] mb-3" aria-hidden="true" />
                <h2 className="font-display font-extrabold text-lg text-[#090D18] mb-2">{title}</h2>
                <p className="text-sm text-gray-600 leading-relaxed">{desc}</p>
              </div>
            );
          })}
        </section>

        {/* Commercial Inquiry Form */}
        <section className="twd-card p-6 sm:p-8 max-w-3xl mx-auto">
          <h2 className="font-display font-extrabold text-2xl text-[#090D18] mb-2">
            Request Our Media Kit &amp; Rate Card
          </h2>
          <p className="text-sm text-gray-600 mb-6">
            Tell us about your campaign goals and our commercial partnerships desk will respond within one business day.
          </p>

          {sent ? (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-6 flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-display font-bold text-base text-emerald-900">
                  Inquiry Submitted
                </h3>
                <p className="text-sm text-emerald-800 mt-1">
                  Our partnerships team has logged your request for <strong>{format}</strong> and will send the current media kit shortly.
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs text-red-700 font-medium">
                  {error}
                </div>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="ad-company" className="block text-xs font-semibold text-[#090D18] mb-1">
                    Company / Organization
                  </label>
                  <input
                    id="ad-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    required
                    placeholder="Organization name"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#155EEF]"
                  />
                </div>
                <div>
                  <label htmlFor="ad-email" className="block text-xs font-semibold text-[#090D18] mb-1">
                    Work Email
                  </label>
                  <input
                    id="ad-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    placeholder="name@company.com"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#155EEF]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="ad-format" className="block text-xs font-semibold text-[#090D18] mb-1">
                  Preferred Placement
                </label>
                <select
                  id="ad-format"
                  value={format}
                  onChange={(e) => setFormat(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#155EEF]"
                >
                  {SITE_INFO.advertise.formats.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="ad-notes" className="block text-xs font-semibold text-[#090D18] mb-1">
                  Campaign Objectives &amp; Timeline
                </label>
                <textarea
                  id="ad-notes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share target launch dates, audience focus, or specific formats..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#155EEF]"
                />
              </div>

              <button type="submit" disabled={submitting} className="twd-btn-red px-6 py-3 text-sm disabled:opacity-60">
                {submitting ? 'Submitting...' : 'Request Media Kit'}
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
