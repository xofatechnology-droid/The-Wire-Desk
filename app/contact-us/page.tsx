'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronRight, Mail, MapPin, Phone, Clock, CheckCircle2 } from 'lucide-react';
import { SITE_INFO } from '@/lib/site-info';

export default function ContactUsPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState(SITE_INFO.contact.departments[0] ?? 'Newsroom & Tips');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch('/api/customers/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'contact',
          name,
          email,
          category: department,
          message,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || 'Could not submit your message. Please check your details.');
        return;
      }
      setSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setError('Network error while sending message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="pb-14">
      <section className="bg-[#090D18] text-white py-12">
        <div className="twd-container">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-gray-400 mb-3">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="text-white font-semibold">Contact Us</span>
          </nav>
          <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white mb-2">
            Contact {SITE_INFO.brand.siteTitle}
          </h1>
          <p className="text-sm sm:text-base text-gray-300 max-w-2xl">
            Send a story tip, request a correction, or connect with our Lagos and Abuja editorial desks.
          </p>
        </div>
      </section>

      <div className="twd-container pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Contact Form */}
          <div className="lg:col-span-7 twd-card p-6 sm:p-8">
            <h2 className="font-display font-extrabold text-2xl text-[#090D18] mb-2">
              Send Us a Message
            </h2>
            <p className="text-sm text-gray-600 mb-6">
              Our editorial and reader-relations teams review incoming correspondence daily.
            </p>

            {submitted ? (
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-6 flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display font-bold text-base text-emerald-900">
                    Message Received
                  </h3>
                  <p className="text-sm text-emerald-800 mt-1">
                    Thank you for contacting {SITE_INFO.brand.siteTitle}. Your note has been routed to the{' '}
                    <strong>{department}</strong> desk.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-4 text-xs font-display font-bold text-[#E50914] hover:underline"
                  >
                    Send another message
                  </button>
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
                    <label htmlFor="contact-name" className="block text-xs font-semibold text-[#090D18] mb-1">
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#E50914]"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-semibold text-[#090D18] mb-1">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#E50914]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-dept" className="block text-xs font-semibold text-[#090D18] mb-1">
                    Department
                  </label>
                  <select
                    id="contact-dept"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#E50914]"
                  >
                    {SITE_INFO.contact.departments.map((dept) => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-msg" className="block text-xs font-semibold text-[#090D18] mb-1">
                    Message
                  </label>
                  <textarea
                    id="contact-msg"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    placeholder="Share details of your inquiry, news tip, or correction request..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#E50914]"
                  />
                </div>

                <button type="submit" disabled={submitting} className="twd-btn-red px-6 py-3 text-sm disabled:opacity-60">
                  {submitting ? 'Sending...' : 'Submit Message'}
                </button>
              </form>
            )}
          </div>

          {/* Newsroom Bureaus */}
          <div className="lg:col-span-5 space-y-5">
            <div className="twd-card p-6 space-y-4">
              <h2 className="font-display font-extrabold text-xl text-[#090D18]">
                Newsroom Bureaus
              </h2>
              <div className="space-y-3 text-sm text-gray-600">
                {SITE_INFO.contact.bureaus.map((bureau) => (
                  <p key={bureau.name} className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#E50914] shrink-0 mt-1" />
                    <span>
                      <strong className="text-[#090D18] block">{bureau.name}</strong>
                      {bureau.address}
                    </span>
                  </p>
                ))}
                <p className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#E50914] shrink-0" />
                  <a href={`tel:${SITE_INFO.contact.phone.replace(/[^\d+]/g, '')}`} className="hover:text-[#E50914] transition-colors">
                    {SITE_INFO.contact.phone}
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#E50914] shrink-0" />
                  <a href={`mailto:${SITE_INFO.contact.email}`} className="hover:text-[#E50914] transition-colors">
                    {SITE_INFO.contact.email}
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#E50914] shrink-0" />
                  <span>{SITE_INFO.contact.deskHours}</span>
                </p>
              </div>
            </div>

            <div className="twd-card p-6 bg-[#F8FAFC]">
              <h3 className="font-display font-bold text-base text-[#090D18] mb-2">
                Reporting an Error?
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed mb-3">
                We take accuracy seriously and publish prompt, transparent corrections whenever a
                factual mistake is identified.
              </p>
              <Link
                href="/corrections-policy"
                className="text-xs font-display font-bold text-[#E50914] hover:underline"
              >
                Read our Corrections Policy →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
