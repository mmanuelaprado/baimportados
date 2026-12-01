import React from 'react';

export function CrownIcon({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="crownGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#B88618" />
          <stop offset="30%" stopColor="#F3D98D" />
          <stop offset="52%" stopColor="#FFF5CC" />
          <stop offset="75%" stopColor="#D4A52C" />
          <stop offset="100%" stopColor="#946509" />
        </linearGradient>
      </defs>
      <path
        d="M6 34L3 13L18.5 23L32 7L45.5 23L61 13L58 34H6Z"
        fill="url(#crownGold)"
        stroke="#FFF4CC"
        strokeOpacity="0.65"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <rect x="7" y="37" width="50" height="4.5" rx="2" fill="url(#crownGold)" />
      <circle cx="32" cy="5" r="3" fill="#FFF4CC" />
      <circle cx="3" cy="11" r="2.5" fill="#F3D98D" />
      <circle cx="61" cy="11" r="2.5" fill="#F3D98D" />
    </svg>
  );
}

export function BrandLogo() {
  return (
    <div className="flex flex-col items-center select-none" aria-label="BA IMPORTADOS">
      {/* Small royal golden crown over the initials */}
      <CrownIcon className="w-[clamp(26px,4dvh,36px)] h-[clamp(18px,2.8dvh,25px)] mb-[clamp(1px,0.3dvh,4px)] drop-shadow-[0_2px_8px_rgba(212,165,44,0.45)]" />

      {/* Large luxury BA monogram */}
      <div className="relative flex items-center justify-center">
        <span className="font-display text-[clamp(2.25rem,5.6dvh,3.6rem)] font-extrabold tracking-[0.06em] leading-none text-gold-metallic drop-shadow-[0_4px_14px_rgba(0,0,0,0.45)]">
          BA
        </span>
      </div>

      {/* Ornamental gold rule + IMPORTADOS below */}
      <div className="mt-[clamp(2px,0.4dvh,5px)] flex items-center gap-2 w-full max-w-[clamp(160px,42vw,210px)] justify-center">
        <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#D4A52C] to-[#F3D98D]" />
        <span className="font-display text-[clamp(9px,1.25dvh,11px)] font-bold tracking-[0.3em] text-[#F3D98D] uppercase whitespace-nowrap pl-[0.3em]">
          IMPORTADOS
        </span>
        <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#D4A52C] to-[#F3D98D]" />
      </div>
    </div>
  );
}
