'use client';

import Link from 'next/link';
import { CATEGORIES } from '@/lib/data';

function Category3DIcon({ slug }: { slug: string }) {
  switch (slug) {
    case 'politics':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11 drop-shadow-md" aria-hidden="true">
          <defs>
            <linearGradient id="polRed" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF4B55" />
              <stop offset="100%" stopColor="#B70C10" />
            </linearGradient>
            <linearGradient id="polDark" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#DC2626" />
              <stop offset="100%" stopColor="#7F1D1D" />
            </linearGradient>
          </defs>
          <polygon points="32,8 8,22 56,22" fill="url(#polRed)" />
          <rect x="10" y="22" width="44" height="5" rx="1.5" fill="url(#polDark)" />
          <rect x="14" y="27" width="6" height="21" rx="1" fill="url(#polRed)" />
          <rect x="24" y="27" width="6" height="21" rx="1" fill="url(#polRed)" />
          <rect x="34" y="27" width="6" height="21" rx="1" fill="url(#polRed)" />
          <rect x="44" y="27" width="6" height="21" rx="1" fill="url(#polRed)" />
          <rect x="9" y="48" width="46" height="5" rx="1.5" fill="url(#polDark)" />
          <rect x="6" y="53" width="52" height="4" rx="2" fill="#991B1B" />
        </svg>
      );
    case 'business':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11 drop-shadow-md" aria-hidden="true">
          <defs>
            <linearGradient id="coinGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
          </defs>
          {/* Left Stack */}
          <ellipse cx="22" cy="48" rx="12" ry="5" fill="#B45309" />
          <rect x="10" y="38" width="24" height="10" fill="url(#coinGold)" />
          <ellipse cx="22" cy="38" rx="12" ry="5" fill="#FDE047" />
          <rect x="10" y="28" width="24" height="10" fill="url(#coinGold)" />
          <ellipse cx="22" cy="28" rx="12" ry="5" fill="#FEF08A" />
          <rect x="10" y="18" width="24" height="10" fill="url(#coinGold)" />
          <ellipse cx="22" cy="18" rx="12" ry="5" fill="#FEF9C3" stroke="#D97706" strokeWidth="1" />
          {/* Right Stack */}
          <ellipse cx="42" cy="52" rx="12" ry="5" fill="#92400E" />
          <rect x="30" y="42" width="24" height="10" fill="url(#coinGold)" />
          <ellipse cx="42" cy="42" rx="12" ry="5" fill="#FDE047" />
          <rect x="30" y="32" width="24" height="10" fill="url(#coinGold)" />
          <ellipse cx="42" cy="32" rx="12" ry="5" fill="#FEF9C3" stroke="#D97706" strokeWidth="1" />
        </svg>
      );
    case 'technology':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11 drop-shadow-md" aria-hidden="true">
          <defs>
            <linearGradient id="lapScreen" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#1D4ED8" />
            </linearGradient>
            <linearGradient id="lapBody" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E2E8F0" />
              <stop offset="100%" stopColor="#94A3B8" />
            </linearGradient>
          </defs>
          <rect x="12" y="13" width="40" height="28" rx="3.5" fill="#334155" />
          <rect x="15" y="16" width="34" height="22" rx="2" fill="url(#lapScreen)" />
          <path d="M18 22h16M18 27h24M18 32h12" stroke="#DBEAFE" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
          <polygon points="8,42 56,42 60,51 4,51" fill="url(#lapBody)" />
          <rect x="26" y="45" width="12" height="3" rx="1.5" fill="#64748B" />
        </svg>
      );
    case 'health':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11 drop-shadow-md" aria-hidden="true">
          <defs>
            <radialGradient id="heartGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FB7185" />
              <stop offset="50%" stopColor="#E11D48" />
              <stop offset="100%" stopColor="#9F1239" />
            </radialGradient>
          </defs>
          <path
            d="M32 54C32 54 10 40 10 23.5C10 15.5 16.2 10 23.5 10C27.8 10 30.8 12.2 32 15C33.2 12.2 36.2 10 40.5 10C47.8 10 54 15.5 54 23.5C54 40 32 54 32 54Z"
            fill="url(#heartGrad)"
          />
          <polyline
            points="14,31 23,31 27,22 33,40 38,27 42,31 50,31"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'world':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11 drop-shadow-md" aria-hidden="true">
          <defs>
            <radialGradient id="oceanGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="55%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#1E3A8A" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="32" r="22" fill="url(#oceanGrad)" />
          <path d="M20 19c4-3 10-3 13 0 2 2 1 6-2 8-3 2-1 5 2 8 2 3-1 9-5 10-5 1-9-4-10-10-1-6-2-12 2-16z" fill="#22C55E" />
          <path d="M40 20c5 2 10 8 9 15-1 6-5 11-10 12-1-4 1-8 2-12 1-4-3-10-1-15z" fill="#16A34A" />
          <ellipse cx="25" cy="21" rx="6" ry="3.5" transform="rotate(-25 25 21)" fill="#FFFFFF" opacity="0.32" />
        </svg>
      );
    case 'sports':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11 drop-shadow-md" aria-hidden="true">
          <defs>
            <radialGradient id="ballGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="75%" stopColor="#E5E7EB" />
              <stop offset="100%" stopColor="#9CA3AF" />
            </radialGradient>
          </defs>
          <circle cx="32" cy="32" r="22" fill="url(#ballGrad)" stroke="#CBD5E1" strokeWidth="1" />
          <polygon points="32,22 40,28 37,37 27,37 24,28" fill="#111827" />
          <polygon points="32,10 38,14 32,18 26,14" fill="#111827" />
          <polygon points="14,24 19,27 17,34 11,31" fill="#111827" />
          <polygon points="50,24 45,27 47,34 53,31" fill="#111827" />
          <polygon points="21,47 27,44 29,51 23,52" fill="#111827" />
          <polygon points="43,47 37,44 35,51 41,52" fill="#111827" />
          <path d="M32 18v4M24 28l-5-1M40 28l5-1M27 37l-1 7M37 37l1 7" stroke="#374151" strokeWidth="1.5" />
        </svg>
      );
    case 'entertainment':
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11 drop-shadow-md" aria-hidden="true">
          <defs>
            <linearGradient id="clapBody" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>
          </defs>
          <g transform="rotate(-12 14 26)">
            <rect x="11" y="13" width="42" height="10" rx="2" fill="#1E293B" />
            <polygon points="16,13 22,13 18,23 12,23" fill="#FFFFFF" />
            <polygon points="28,13 34,13 30,23 24,23" fill="#FFFFFF" />
            <polygon points="40,13 46,13 42,23 36,23" fill="#FFFFFF" />
          </g>
          <rect x="11" y="25" width="42" height="28" rx="3.5" fill="url(#clapBody)" />
          <rect x="11" y="25" width="42" height="7" fill="#E2E8F0" />
          <polygon points="16,25 22,25 26,32 20,32" fill="#1E293B" />
          <polygon points="28,25 34,25 38,32 32,32" fill="#1E293B" />
          <polygon points="40,25 46,25 50,32 44,32" fill="#1E293B" />
          <polygon points="28,37 40,43 28,49" fill="#F59E0B" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 64 64" className="w-11 h-11 drop-shadow-md" aria-hidden="true">
          <defs>
            <linearGradient id="houseRoof" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#EF4444" />
              <stop offset="100%" stopColor="#B91C1C" />
            </linearGradient>
            <linearGradient id="houseWall" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FEF3C7" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          </defs>
          <rect x="14" y="28" width="36" height="26" rx="2.5" fill="url(#houseWall)" />
          <polygon points="32,10 8,30 56,30" fill="url(#houseRoof)" />
          <rect x="27" y="38" width="10" height="16" rx="1.5" fill="#92400E" />
          <rect x="18" y="34" width="6" height="6" rx="1" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1" />
          <rect x="40" y="34" width="6" height="6" rx="1" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1" />
        </svg>
      );
  }
}

export function CategoryIcons() {
  return (
    <section className="pb-5" aria-label="Browse news categories">
      <div className="twd-container">
        <div className="twd-card overflow-hidden">
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 divide-y sm:divide-y-0 sm:divide-x divide-gray-200">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                className="group flex flex-col items-center justify-center py-4 px-2 hover:bg-gray-50 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E50914]"
              >
                <div className="transition-transform duration-200 ease-out group-hover:-translate-y-1.5 group-hover:scale-110">
                  <Category3DIcon slug={cat.slug} />
                </div>
                <span className="mt-2 font-display font-bold text-[13.5px] text-[#090D18] group-hover:text-[#E50914] transition-colors whitespace-nowrap">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}