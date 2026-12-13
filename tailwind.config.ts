import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#12130F',
        paper: '#F6F2E9',
        paperdim: '#EDE7D8',
        rule: '#D8D0BC',
        wire: '#B8401E',
        wiredark: '#8F2F14',
        moss: '#3E4C3A',
        // The-Wire-Desk custom colors
        'twd-primary-red': '#E50914',
        'twd-primary-red-dark': '#B70C10',
        'twd-dark-navy': '#111827',
        'twd-black': '#090D18',
        'twd-white': '#FFFFFF',
        'twd-light-grey': '#F3F4F6',
        'twd-accent-blue': '#155EEF',
        'twd-accent-blue-dark': '#0E47C9',
        'twd-text-primary': '#090D18',
        'twd-text-secondary': '#374151',
        'twd-text-muted': '#6B7280',
        'twd-border': '#E5E7EB',
      },
      fontFamily: {
        display: ['"Poppins"', 'Georgia', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      borderRadius: {
        'twd-radius': '8px',
        'twd-radius-lg': '12px',
      },
      maxWidth: {
        content: '1240px',
      },
      boxShadow: {
        'twd-lg': '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};

export default config;