import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#090D18',
        paper: '#FFFFFF',
        paperdim: '#F3F4F6',
        rule: '#E5E7EB',
        wire: '#E50914',
        wiredark: '#B70C10',
        moss: '#15803D',
        'twd-red': '#E50914',
        'twd-red-dark': '#B70C10',
        'twd-navy': '#111827',
        'twd-black': '#090D18',
        'twd-white': '#FFFFFF',
        'twd-grey': '#F3F4F6',
        'twd-blue': '#155EEF',
        'twd-blue-dark': '#0E47C9',
        'twd-purple': '#6D28D9',
        'twd-green': '#16A34A',
        'twd-emerald': '#15803D',
        'twd-orange': '#EA580C',
        'twd-rose': '#E11D48',
        'twd-indigo': '#4F46E5',
        'twd-text': '#090D18',
        'twd-muted': '#6B7280',
        'twd-border': '#E5E7EB',
      },
      fontFamily: {
        display: ['var(--font-plus-jakarta)', 'system-ui', 'sans-serif'],
        body: ['var(--font-dm-sans)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },
      maxWidth: {
        content: '1280px',
      },
      boxShadow: {
        'twd-card': '0 2px 10px -2px rgba(9, 13, 24, 0.08), 0 1px 3px rgba(9, 13, 24, 0.05)',
        'twd-lift': '0 14px 28px -8px rgba(9, 13, 24, 0.16), 0 4px 10px -2px rgba(9, 13, 24, 0.08)',
        'twd-hero': '0 20px 40px -15px rgba(9, 13, 24, 0.28)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};

export default config;