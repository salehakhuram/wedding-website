import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
}

export default function Logo({ className = '', size = 'md', showSubtitle = true }: LogoProps) {
  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
  };

  const titleSizes = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-4xl',
  };

  const subSizes = {
    sm: 'text-[8px] tracking-[0.2em]',
    md: 'text-[9px] tracking-[0.25em]',
    lg: 'text-[11px] tracking-[0.3em]',
  };

  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      {/* Luxury Gold Monogram Emblem */}
      <div
        className={`${iconSizes[size]} relative flex items-center justify-center rounded-full bg-gradient-to-br from-brand-charcoal via-brand-dark to-black border border-brand-gold/50 shadow-lg group-hover:border-brand-gold group-hover:scale-105 transition-all duration-300`}
      >
        <svg
          viewBox="0 0 100 100"
          className="w-3/4 h-3/4 text-brand-gold fill-current"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer Royal Ring */}
          <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 2" />
          <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="1.5" />
          
          {/* Stylized A Monogram with Royal Crown Motif */}
          <path
            d="M50 16 L65 52 L59 52 L55 42 L45 42 L41 52 L35 52 Z M50 26 L46.5 36 L53.5 36 Z"
            fill="currentColor"
          />
          {/* Regal Crescent / Base Arch */}
          <path
            d="M 30 65 Q 50 78 70 65 Q 50 72 30 65 Z"
            fill="currentColor"
          />
          {/* Aperture Sparkles */}
          <circle cx="50" cy="80" r="2.5" fill="currentColor" />
          <circle cx="35" cy="76" r="1.5" fill="currentColor" />
          <circle cx="65" cy="76" r="1.5" fill="currentColor" />
        </svg>
      </div>

      {/* Brand Name Typography */}
      <div className="flex flex-col">
        <span
          className={`font-serif ${titleSizes[size]} font-semibold tracking-[0.2em] text-white group-hover:text-brand-gold transition-colors leading-none`}
        >
          A U R A
        </span>
        {showSubtitle && (
          <span className={`${subSizes[size]} uppercase text-brand-gold/80 font-sans font-medium mt-1 leading-none`}>
            Studio • Fine Art
          </span>
        )}
      </div>
    </div>
  );
}
