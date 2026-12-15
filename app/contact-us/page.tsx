'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronRight, Mail, MapPin, Phone, Clock, CheckCircle2 } from 'lucide-react';

export default function ContactUsPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState('Newsroom & Tips');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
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
            Contact The-Wire-Desk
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
                    Thank you for contacting The-Wire-Desk. Your note has been routed to the{' '}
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
                    <option>Newsroom &amp; Tips</option>
                    <option>Corrections &amp; Standards</option>
                    <option>Advertising &amp; Sponsorship</option>
                    <option>General Reader Support</option>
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

                <button type="submit" className="twd-btn-red px-6 py-3 text-sm">
                  Submit Message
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
                <p className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#E50914] shrink-0 mt-1" />
                  <span>
                    <strong className="text-[#090D18] block">Lagos Headquarters</strong>
                    15 Awolowo Road, Ikoyi, Lagos, Nigeria
                  </span>
                </p>
                <p className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#E50914] shrink-0 mt-1" />
                  <span>
                    <strong className="text-[#090D18] block">Abuja Bureau</strong>
                    Plot 42 Diplomatic Drive, Central Business District, Abuja
                  </span>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#E50914] shrink-0" />
                  <span>+234 (0) 800-WIRE-DESK</span>
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#E50914] shrink-0" />
                  <span>newsroom@the-wire-desk.example</span>
                </p>
                <p className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#E50914] shrink-0" />
                  <span>Editorial Desk: Monday – Sunday, 06:00 – 23:00 WAT</span>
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
