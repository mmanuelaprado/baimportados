import React from 'react';

export function CrownIcon({
  className = 'w-7 h-5',
  variant = 'gold',
}: {
  className?: string;
  variant?: 'gold' | 'emerald';
}) {
  const gradId = variant === 'emerald' ? 'crownEmerald' : 'crownLuxuryGold';

  return (
    <svg
      viewBox="0 0 64 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="crownLuxuryGold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="28%" stopColor="#FDE047" />
          <stop offset="55%" stopColor="#F59E0B" />
          <stop offset="82%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#B45309" />
        </linearGradient>
        <linearGradient id="crownEmerald" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#064E3B" />
          <stop offset="55%" stopColor="#022C22" />
          <stop offset="100%" stopColor="#011812" />
        </linearGradient>
      </defs>
      <path
        d="M6 34L3 13L18.5 23L32 7L45.5 23L61 13L58 34H6Z"
        fill={`url(#${gradId})`}
        stroke={variant === 'emerald' ? '#FDE047' : '#FFFBEB'}
        strokeOpacity="0.85"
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
        fill={variant === 'emerald' ? '#FDE047' : '#FFFBEB'}
      />
      <circle
        cx="3"
        cy="11"
        r="2.5"
        fill={variant === 'emerald' ? '#F59E0B' : '#FEF08A'}
      />
      <circle
        cx="61"
        cy="11"
        r="2.5"
        fill={variant === 'emerald' ? '#F59E0B' : '#FEF08A'}
      />
    </svg>
  );
}

export function BrandLogo() {
  return (
    <div className="relative flex flex-col items-center select-none" aria-label="BA IMPORTADOS">
      {/* Iluminação dourada suave atrás da coroa e monograma */}
      <div
        className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 w-44 h-24 rounded-full bg-[radial-gradient(circle,_rgba(253,224,71,0.32)_0%,_rgba(245,158,11,0.12)_55%,_transparent_75%)] blur-lg"
        aria-hidden="true"
      />

      {/* Coroa real dourada */}
      <CrownIcon className="relative z-10 w-9 h-6 sm:w-10 sm:h-7 mb-1 drop-shadow-[0_4px_12px_rgba(253,224,71,0.55)]" />

      {/* Monograma luxuoso em ouro metálico com profundidade */}
      <div className="relative z-10 flex items-center justify-center">
        <span className="font-display text-4xl sm:text-[2.75rem] font-extrabold tracking-[0.08em] leading-none text-gold-metallic drop-shadow-[0_4px_14px_rgba(0,0,0,0.65)]">
          BA
        </span>
      </div>

      {/* Filetes dourados + IMPORTADOS com presença */}
      <div className="relative z-10 mt-1.5 flex items-center gap-2.5 w-full max-w-[230px] justify-center">
        <span className="h-[1.5px] flex-1 bg-gradient-to-r from-transparent via-[#F59E0B] to-[#FDE047]" />
        <span className="font-display text-xs sm:text-[13px] font-bold tracking-[0.32em] text-[#FEF08A] uppercase whitespace-nowrap pl-[0.32em] drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]">
          IMPORTADOS
        </span>
        <span className="h-[1.5px] flex-1 bg-gradient-to-l from-transparent via-[#F59E0B] to-[#FDE047]" />
      </div>
    </div>
  );
}
