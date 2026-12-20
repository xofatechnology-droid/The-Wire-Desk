'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ShieldCheck,
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowLeft,
  UserCheck,
  AlertCircle,
  Loader2,
  PlayCircle,
} from 'lucide-react';
import { BrandLogo } from '@/components/BrandLogo';
import { CmsDashboard } from '@/components/cms/CmsDashboard';

export interface AuthenticatedAdmin {
  email: string;
  name: string;
  role: 'Super Administrator' | 'Demo Preview';
}

interface AuthStatusResponse {
  mode: 'setup' | 'login';
  envConfigured: boolean;
  emailHint: string | null;
}

export function CmsAuthGate() {
  // Signed session token is kept strictly in React memory (never localStorage or sessionStorage)
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<AuthenticatedAdmin | null>(null);

  const [statusLoading, setStatusLoading] = useState(true);
  const [authStatus, setAuthStatus] = useState<AuthStatusResponse | null>(null);

  const [name, setName] = useState('Admin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchStatus = useCallback(async () => {
    setStatusLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/auth/status', { cache: 'no-store' });
      const data = (await res.json()) as AuthStatusResponse;
      setAuthStatus(data);
      if (data.emailHint) {
        setEmail((prev) => prev || data.emailHint || '');
      }
    } catch {
      setError('Unable to reach authentication service. Please refresh.');
    } finally {
      setStatusLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStatus();
  }, [fetchStatus]);

  const handleSignOut = useCallback(async () => {
    if (token) {
      try {
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
        });
      } catch {
        // Clear client session regardless
      }
    }
    setToken(null);
    setUser(null);
    setPassword('');
    setConfirmPassword('');
    fetchStatus();
  }, [token, fetchStatus]);

  const handleSetupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/auth/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, name }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Setup failed.');
        if (res.status === 403) fetchStatus();
        return;
      }
      setToken(data.token);
      setUser(data.user);
      setPassword('');
      setConfirmPassword('');
    } catch {
      setError('Network error while configuring administrator account.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Invalid credentials.');
        if (res.status === 409) fetchStatus();
        return;
      }
      setToken(data.token);
      setUser(data.user);
      setPassword('');
    } catch {
      setError('Network error while signing in.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDemoLogin = async () => {
    setError(null);
    setDemoLoading(true);
    try {
      const res = await fetch('/api/auth/demo', { method: 'POST' });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Unable to start demo preview.');
        return;
      }
      setToken(data.token);
      setUser(data.user);
      setPassword('');
      setConfirmPassword('');
    } catch {
      setError('Network error while starting demo preview.');
    } finally {
      setDemoLoading(false);
    }
  };

  if (token && user) {
    return (
      <CmsDashboard
        authUser={user}
        authToken={token}
        onSessionExpired={() => {
          setToken(null);
          setUser(null);
          setError('Your session expired or was revoked. Please sign in again.');
          fetchStatus();
        }}
        onSignOut={handleSignOut}
      />
    );
  }

  const isSetup = authStatus?.mode === 'setup';

  return (
    <div className="min-h-screen bg-[#090D18] flex flex-col justify-between px-4 py-8 relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            'radial-gradient(circle at 20% 20%, rgba(227,6,19,0.28), transparent 45%), radial-gradient(circle at 80% 80%, rgba(21,94,239,0.22), transparent 45%)',
        }}
      />

      <div className="relative z-10 max-w-md w-full mx-auto my-auto">
        <div className="mb-6 flex items-center justify-between">
          <BrandLogo variant="dark" compact />
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-gray-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Site</span>
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl border border-gray-200/80 p-6 sm:p-8">
          {statusLoading ? (
            <div className="py-12 flex flex-col items-center justify-center gap-3 text-gray-500">
              <Loader2 className="w-6 h-6 animate-spin text-[#E30613]" />
              <p className="text-xs font-medium">Checking authentication status…</p>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-[#E30613] shrink-0">
                  {isSetup ? <UserCheck className="w-5 h-5" /> : <ShieldCheck className="w-5 h-5" />}
                </div>
                <div>
                  <h1 className="font-display font-extrabold text-xl text-[#111827] leading-tight">
                    {isSetup ? 'First-Run Admin Setup' : 'Editorial Desk Sign In'}
                  </h1>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {isSetup
                      ? 'Claim your administrator password to unlock the private CMS'
                      : 'Sign in to manage articles, audience records & brand settings'}
                  </p>
                </div>
              </div>

              {isSetup && (
                <div className="mb-5 p-3.5 rounded-xl bg-amber-50 border border-amber-200/80 text-xs text-amber-900 leading-relaxed">
                  <strong>One-time setup:</strong> Create an administrator email and password (8+ characters). This setup locks permanently once claimed, or when <code className="font-mono font-semibold">ADMIN_PASSCODE</code> is set in environment secrets.
                </div>
              )}

              {error && (
                <div
                  role="alert"
                  className="mb-5 p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-[#B91C1C] flex items-start gap-2"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={isSetup ? handleSetupSubmit : handleLoginSubmit} className="space-y-4">
                {isSetup && (
                  <div>
                    <label htmlFor="auth-name" className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Display Name
                    </label>
                    <input
                      id="auth-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Admin"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-gray-200 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#E30613]/20 focus:border-[#E30613]"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="auth-email" className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Admin Email
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="auth-email"
                      type="email"
                      required
                      autoComplete="username"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="admin@the-wire-desk.com"
                      className="w-full pl-10 pr-3.5 py-2.5 rounded-lg border border-gray-200 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#E30613]/20 focus:border-[#E30613]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="auth-password" className="block text-xs font-semibold text-gray-700 mb-1.5">
                    {isSetup ? 'Create Password (min. 8 characters)' : 'Password'}
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="auth-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={isSetup ? 8 : 1}
                      autoComplete={isSetup ? 'new-password' : 'current-password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={isSetup ? 'Choose a strong password' : 'Enter your password'}
                      className="w-full pl-10 pr-10 py-2.5 rounded-lg border border-gray-200 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#E30613]/20 focus:border-[#E30613]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {isSetup && (
                  <div>
                    <label htmlFor="auth-confirm" className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="auth-confirm"
                        type={showPassword ? 'text' : 'password'}
                        required
                        minLength={8}
                        autoComplete="new-password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Re-enter password"
                        className="w-full pl-10 pr-3.5 py-2.5 rounded-lg border border-gray-200 text-sm text-[#111827] focus:outline-none focus:ring-2 focus:ring-[#E30613]/20 focus:border-[#E30613]"
                      />
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting || demoLoading}
                  className="w-full py-2.5 px-4 rounded-lg bg-[#E30613] hover:bg-[#B70C10] text-white font-semibold text-sm shadow-sm transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>
                    {submitting
                      ? isSetup
                        ? 'Securing Account…'
                        : 'Verifying…'
                      : isSetup
                      ? 'Create Admin & Enter Portal'
                      : 'Sign In to Portal'}
                  </span>
                </button>
              </form>

              <div className="relative my-5">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200" />
                </div>
                <div className="relative flex justify-center text-[11px] uppercase tracking-wider">
                  <span className="bg-white px-2.5 text-gray-400 font-semibold">Or preview first</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleDemoLogin}
                disabled={submitting || demoLoading}
                className="w-full py-2.5 px-4 rounded-lg border border-gray-200 bg-gray-50 hover:bg-gray-100 text-[#111827] font-semibold text-sm transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
              >
                {demoLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin text-[#E30613]" />
                ) : (
                  <PlayCircle className="w-4 h-4 text-[#E30613]" />
                )}
                <span>{demoLoading ? 'Opening Demo Workspace…' : 'Demo Login (Preview Admin)'}</span>
              </button>
              <p className="text-[11px] text-gray-500 mt-2 text-center">
                Explore the full CMS layout in a safe sandbox. Live site files &amp; real customer records stay protected.
              </p>

              <p className="text-[11px] text-gray-400 mt-4 text-center leading-relaxed">
                Protected by server-verified signed sessions and salted password hashing. Sessions stay in memory only and clear on sign out.
              </p>
            </>
          )}
        </div>
      </div>

      <p className="relative z-10 text-center text-xs text-gray-500 mt-6">
        © {new Date().getFullYear()} The-Wire-Desk Private Editorial Desk
      </p>
    </div>
  );
}
