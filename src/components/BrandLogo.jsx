import React from 'react';
import brandMark from '../assets/apeg-mark.jpg';

/**
 * Authentic American Private Equity Group logo & wordmark.
 * Mirrors the website's clean geometric "A" mark and uppercase Lato wordmark.
 */
export function BrandLogo({ variant = 'dark', size = 'md', showSubtitle = false, stacked = false }) {
  const isLight = variant === 'light';
  const markSizes = {
    sm: 'h-8 w-8 rounded-lg',
    md: 'h-10 w-10 rounded-xl',
    lg: 'h-14 w-14 rounded-2xl',
  };

  return (
    <div
      className={`inline-flex ${
        stacked ? 'flex-col text-center' : 'flex-row text-left'
      } items-center gap-3`}
    >
      <div
        className={`${markSizes[size]} flex shrink-0 items-center justify-center overflow-hidden border ${
          isLight
            ? 'border-white/25 bg-[#0A1F2B] shadow-md'
            : 'border-[#123244]/15 bg-[#123244] shadow-sm'
        }`}
      >
        <img
          src={brandMark}
          alt="American Private Equity Group emblem"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="min-w-0">
        <p
          className={`font-sans font-bold uppercase tracking-[0.14em] leading-tight ${
            size === 'lg' ? 'text-[13px]' : size === 'sm' ? 'text-[10px]' : 'text-[11px]'
          } ${isLight ? 'text-white' : 'text-[#123244]'}`}
        >
          American Private Equity Group
        </p>
        {showSubtitle && (
          <p
            className={`mt-0.5 text-[11px] font-normal tracking-wide ${
              isLight ? 'text-[#BAC6D1]' : 'text-[#595959]'
            }`}
          >
            Privately Held Investment Group
          </p>
        )}
      </div>
    </div>
  );
}
