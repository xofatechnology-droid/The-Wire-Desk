'use client';

import { useState } from 'react';
import { Mail, Send, CheckCircle2 } from 'lucide-react';

interface NewsletterProps {
  compact?: boolean;
}

export function Newsletter({ compact = false }: NewsletterProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('submitting');
    setError(null);
    try {
      const res = await fetch('/api/customers/subscribers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || 'Please enter a valid email address.');
        setStatus('idle');
        return;
      }
      setStatus('success');
      setEmail('');
    } catch {
      setError('Could not subscribe right now. Please try again.');
      setStatus('idle');
    }
  };

  return (
    <aside
      id="twd-newsletter"
      className="rounded-xl overflow-hidden bg-gradient-to-br from-[#DC2626] via-[#D90A14] to-[#991B1B] text-white shadow-twd-card flex flex-col justify-between relative"
    >
      {/* Subtle Paper Plane Visual */}
      <Send
        className="pointer-events-none absolute right-3 top-10 w-16 h-16 text-white/15 -rotate-12"
        aria-hidden="true"
      />

      <div className={compact ? 'p-4' : 'p-5'}>
        <div className="flex items-center gap-2 mb-2">
          <Mail className="w-5 h-5 text-white shrink-0" aria-hidden="true" />
          <h2 className="font-display font-extrabold text-lg tracking-tight text-white">
            Newsletter
          </h2>
        </div>

        <p className="text-xs sm:text-[13px] text-white/95 leading-snug mb-3.5 pr-6">
          Get the latest news delivered to your inbox.
        </p>

        {status === 'success' ? (
          <div className="bg-white/15 border border-white/25 rounded-lg p-3 text-xs font-medium text-white flex items-start gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">You&apos;re subscribed!</p>
              <p className="text-white/85 mt-0.5">
                Watch your inbox for The-Wire-Desk morning &amp; evening briefings.
              </p>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-2.5">
            <label htmlFor="twd-newsletter-input" className="sr-only">
              Email address
            </label>
            <input
              id="twd-newsletter-input"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="w-full px-3.5 py-2.5 rounded-lg bg-white text-[#090D18] placeholder-gray-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-white/80 shadow-inner"
            />
            {error && <p className="text-[11px] text-amber-200 font-medium">{error}</p>}
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full py-2.5 rounded-lg bg-[#99070E] hover:bg-[#7F060B] text-white font-display font-bold text-sm transition-colors shadow-sm disabled:opacity-60"
            >
              {status === 'submitting' ? 'Subscribing...' : 'Subscribe'}
            </button>
          </form>
        )}
      </div>
    </aside>
  );
}