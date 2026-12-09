import React from 'react';

export function CrownIcon({
  className = 'w-6 h-6',
  variant = 'amber',
}: {
  className?: string;
  variant?: 'amber' | 'espresso';
}) {
  const gradId = variant === 'espresso' ? 'crownEspresso' : 'crownAmber';

  return (
    <svg
      viewBox="0 0 64 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="crownAmber" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B45309" />
          <stop offset="32%" stopColor="#F59E0B" />
          <stop offset="55%" stopColor="#FDE047" />
          <stop offset="80%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#92400E" />
        </linearGradient>
        <linearGradient id="crownEspresso" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2B1206" />
          <stop offset="50%" stopColor="#4A1F0A" />
          <stop offset="100%" stopColor="#240E04" />
        </linearGradient>
      </defs>
      <path
        d="M6 34L3 13L18.5 23L32 7L45.5 23L61 13L58 34H6Z"
        fill={`url(#${gradId})`}
        stroke={variant === 'espresso' ? '#F59E0B' : '#FFF7D6'}
        strokeOpacity="0.7"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <rect
        x="7"
        y="37"
        width="50"
        height="4.5"
        rx="2"
        fill={`url(#${gradId})`}
      />
      <circle
        cx="32"
        cy="5"
        r="3"
        fill={variant === 'espresso' ? '#D97706' : '#FEF08A'}
      />
      <circle
        cx="3"
        cy="11"
        r="2.5"
        fill={variant === 'espresso' ? '#F59E0B' : '#FBBF24'}
      />
      <circle
        cx="61"
        cy="11"
        r="2.5"
        fill={variant === 'espresso' ? '#F59E0B' : '#FBBF24'}
      />
    </svg>
  );
}

export function BrandLogo() {
  return (
    <div className="flex flex-col items-center select-none" aria-label="BA IMPORTADOS">
      {/* Small royal amber-gold crown over the initials */}
      <CrownIcon className="w-[clamp(22px,3.2dvh,30px)] h-[clamp(15px,2.2dvh,21px)] mb-[clamp(1px,0.2dvh,3px)] drop-shadow-[0_2px_6px_rgba(217,119,6,0.3)]" />

      {/* Large luxury BA monogram in deep espresso with warm metallic sheen */}
      <div className="relative flex items-center justify-center">
        <span className="font-display text-[clamp(1.85rem,4.4dvh,2.9rem)] font-extrabold tracking-[0.06em] leading-none text-[#2B1206] drop-shadow-[0_2px_10px_rgba(245,158,11,0.18)]">
          BA
        </span>
      </div>

      {/* Sleek amber rule + IMPORTADOS below */}
      <div className="mt-[clamp(1px,0.35dvh,4px)] flex items-center gap-2 w-full max-w-[clamp(150px,40vw,200px)] justify-center">
        <span className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent via-[#D97706] to-[#F59E0B]" />
        <span className="font-display text-[clamp(8.5px,1.2dvh,10.5px)] font-bold tracking-[0.3em] text-[#92400E] uppercase whitespace-nowrap pl-[0.3em]">
          IMPORTADOS
        </span>
        <span className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent via-[#D97706] to-[#F59E0B]" />
      </div>
    </div>
  );
}
