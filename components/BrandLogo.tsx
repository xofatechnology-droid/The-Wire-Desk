'use client';

import Link from 'next/link';
import { useBrandSettings } from '@/components/BrandProvider';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function BrandLogo({ variant = 'light', compact = false }: BrandLogoProps) {
  const { brand } = useBrandSettings();
  const isDark = variant === 'dark';

  const titleParts = brand.siteTitle.trim().split('-');
  const hasHyphen = titleParts.length > 1;
  const titlePrefix = hasHyphen ? `${titleParts.slice(0, -1).join('-')}-` : brand.siteTitle;
  const titleAccent = hasHyphen ? titleParts[titleParts.length - 1] : '';

  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E50914] rounded-lg"
      aria-label={`${brand.siteTitle} — Home`}
    >
      {brand.logoDataUrl ? (
        <img
          src={brand.logoDataUrl}
          alt={brand.siteTitle}
          className={`w-auto object-contain ${compact ? 'h-9 max-w-[175px]' : 'h-12 max-w-[230px]'}`}
        />
      ) : (
        <>
          {/* 3D Red News Globe Emblem */}
          <div className={`relative shrink-0 ${compact ? 'w-10 h-10' : 'w-12 h-12 sm:w-14 sm:h-14'}`}>
            <svg
              viewBox="0 0 64 64"
              className="w-full h-full drop-shadow-md transition-transform duration-300 group-hover:scale-105"
              aria-hidden="true"
            >
              <defs>
                <radialGradient id={`twdGlobeGrad-${variant}`} cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#FF4B55" />
                  <stop offset="52%" stopColor={brand.primaryColor} />
                  <stop offset="100%" stopColor="#8F070E" />
                </radialGradient>
                <linearGradient id={`twdRingGrad-${variant}`} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FF6B6B" />
                  <stop offset="50%" stopColor={brand.primaryColor} />
                  <stop offset="100%" stopColor="#991B1B" />
                </linearGradient>
              </defs>
              {/* Outer Orbital Swoosh */}
              <ellipse
                cx="32"
                cy="33"
                rx="28"
                ry="13"
                transform="rotate(-22 32 33)"
                fill="none"
                stroke={`url(#twdRingGrad-${variant})`}
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeDasharray="96 28"
              />
              {/* 3D Globe Sphere */}
              <circle cx="32" cy="32" r="20" fill={`url(#twdGlobeGrad-${variant})`} />
              {/* Stylized Continents & Latitude Grid */}
              <path
                d="M21 23c3-4 9-6 14-4 2 1 5 3 4 6-1 2-4 2-6 4-1 2 1 5-1 7-3 3-8 2-10-1-2-3-3-8-1-12z"
                fill="#FFFFFF"
                fillOpacity="0.92"
              />
              <path
                d="M39 24c4 1 8 5 7 10-1 4-4 7-8 8-1-3 0-6 1-9 1-3-2-6 0-9z"
                fill="#FFFFFF"
                fillOpacity="0.86"
              />
              <ellipse
                cx="32"
                cy="32"
                rx="19.5"
                ry="7"
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.35"
                strokeWidth="1.2"
              />
              <ellipse
                cx="32"
                cy="32"
                rx="8.5"
                ry="19.5"
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.3"
                strokeWidth="1.2"
              />
              {/* Specular 3D Highlight */}
              <ellipse cx="25" cy="22" rx="6" ry="3.5" transform="rotate(-25 25 22)" fill="#FFFFFF" fillOpacity="0.35" />
              {/* Broadcast Signal Dot */}
              <circle cx="53" cy="19" r="3.4" fill={brand.primaryColor} stroke="#FFFFFF" strokeWidth="1.4" />
            </svg>
          </div>

          {/* Wordmark & Tagline */}
          <div className="flex flex-col leading-none">
            <span
              className={`font-display font-extrabold tracking-tight whitespace-nowrap ${
                compact ? 'text-xl' : 'text-2xl sm:text-[31px]'
              } ${isDark ? 'text-white' : 'text-[#090D18]'}`}
            >
              {titlePrefix}
              {titleAccent && (
                <span style={{ color: brand.primaryColor }}>{titleAccent}</span>
              )}
            </span>
            <span
              className={`italic font-medium tracking-tight mt-0.5 ${
                compact ? 'text-[11px]' : 'text-xs sm:text-[13.5px]'
              } ${isDark ? 'text-gray-300' : 'text-[#1F2937]'}`}
            >
              {brand.tagline}
            </span>
          </div>
        </>
      )}
    </Link>
  );
}
