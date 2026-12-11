import React, { useRef, useState } from 'react';
import {
  Crown,
  MessageSquareText,
  PackageCheck,
  Snowflake,
  Sparkles,
  TreePine,
} from 'lucide-react';
import { BrandLogo, CrownIcon } from './components/BrandLogo';
import { WhatsAppIcon } from './components/WhatsAppIcon';

const BACKGROUND_IMAGE_URL =
  '/src/assets/images/tg15_tirzepatida_modern_amber_1796834393929.jpg';
const PRODUCT_PNG_URL = '/assets/aistudio/imagem_produto__1__b9db34b8.png';
const SECOND_PRODUCT_PNG_URL = '/assets/aistudio/18_1789092965_33f927_ab3f5b1f.png';

const WHATSAPP_DIRECT_URL = 'https://wa.me/557199269529';

const GOLDEN_PARTICLES = [
  { left: '5%', size: 10, duration: '11s', delay: '-1.5s', drift: '14px', opacity: 0.58, kind: 'flake' as const },
  { left: '14%', size: 5, duration: '9.5s', delay: '-4.2s', drift: '-12px', opacity: 0.72, kind: 'dot' as const },
  { left: '24%', size: 12, duration: '12.5s', delay: '-7.1s', drift: '18px', opacity: 0.52, kind: 'flake' as const },
  { left: '36%', size: 4, duration: '10.2s', delay: '-2.8s', drift: '-14px', opacity: 0.68, kind: 'dot' as const },
  { left: '48%', size: 11, duration: '11.8s', delay: '-6.0s', drift: '12px', opacity: 0.5, kind: 'flake' as const },
  { left: '61%', size: 5, duration: '9.8s', delay: '-8.4s', drift: '-16px', opacity: 0.72, kind: 'dot' as const },
  { left: '73%', size: 12, duration: '12.2s', delay: '-3.4s', drift: '16px', opacity: 0.55, kind: 'flake' as const },
  { left: '84%', size: 4, duration: '10.6s', delay: '-5.1s', drift: '-12px', opacity: 0.7, kind: 'dot' as const },
  { left: '93%', size: 10, duration: '11.2s', delay: '-0.9s', drift: '-10px', opacity: 0.54, kind: 'flake' as const },
];

const TWINKLE_STARS = [
  { top: '9%', left: '13%', size: 12, duration: '2.6s', delay: '0s' },
  { top: '12%', left: '86%', size: 14, duration: '3.1s', delay: '-1.1s' },
  { top: '31%', left: '7%', size: 10, duration: '2.8s', delay: '-0.6s' },
  { top: '36%', left: '92%', size: 11, duration: '3.4s', delay: '-1.9s' },
  { top: '57%', left: '9%', size: 12, duration: '2.9s', delay: '-1.4s' },
  { top: '60%', left: '90%', size: 13, duration: '2.5s', delay: '-0.3s' },
];

function FourPointStar({
  className = 'w-3 h-3',
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      style={style}
      aria-hidden="true"
    >
      <path d="M12 0L14.7 9.3L24 12L14.7 14.7L12 24L9.3 14.7L0 12L9.3 9.3L12 0Z" />
    </svg>
  );
}

export default function App() {
  const [primaryImageError, setPrimaryImageError] = useState(false);
  const [secondaryImageError, setSecondaryImageError] = useState(false);
  const [consultationInput, setConsultationInput] = useState('');
  const [inputError, setInputError] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const okLinkRef = useRef<HTMLAnchorElement>(null);

  const trimmedInput = consultationInput.trim();
  const whatsappMessage = trimmedInput
    ? `Olá! Gostaria de saber mais sobre: ${trimmedInput}`
    : '';
  const whatsappConsultationUrl = whatsappMessage
    ? `${WHATSAPP_DIRECT_URL}?text=${encodeURIComponent(whatsappMessage)}`
    : WHATSAPP_DIRECT_URL;

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!trimmedInput) {
      setInputError(true);
      inputRef.current?.focus();
      return;
    }
    setInputError(false);
    okLinkRef.current?.click();
  };

  const handleOkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!trimmedInput) {
      e.preventDefault();
      setInputError(true);
      inputRef.current?.focus();
    } else {
      setInputError(false);
    }
  };

  return (
    <div className="min-h-[100dvh] w-full max-w-[100vw] bg-[#010C08] bg-[radial-gradient(ellipse_at_top,_#064E3B_0%,_#021E16_45%,_#010906_100%)] flex flex-col items-center justify-center sm:py-5 sm:px-4">
      {/* Container principal mobile-first de campanha promocional */}
      <main className="relative w-full min-h-[100dvh] sm:min-h-0 max-w-[480px] bg-emerald-luxury sm:rounded-[30px] sm:border sm:border-[#F59E0B]/60 sm:shadow-[0_32px_90px_rgba(0,0,0,0.85),0_0_65px_rgba(245,158,11,0.2)] flex flex-col justify-between overflow-x-hidden overflow-y-hidden">
        {/* Camada sutil da foto de estúdio sob véu esmeralda escuro */}
        <div
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          aria-hidden="true"
        >
          <img
            src={BACKGROUND_IMAGE_URL}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-[0.1] scale-105 blur-[2px]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#02241A]/85 via-[#021912]/80 to-[#010C08]/95" />
        </div>

        {/* Partículas douradas discretas em movimento */}
        <div
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
          aria-hidden="true"
        >
          {GOLDEN_PARTICLES.map((particle, index) => (
            <span
              key={index}
              className="animate-particle-drift absolute -top-5 select-none"
              style={
                {
                  left: particle.left,
                  '--particle-duration': particle.duration,
                  '--particle-delay': particle.delay,
                  '--particle-drift': particle.drift,
                  '--particle-opacity': particle.opacity,
                } as React.CSSProperties
              }
            >
              {particle.kind === 'flake' ? (
                <Snowflake
                  style={{ width: particle.size, height: particle.size }}
                  className="text-[#FDE047]/80 drop-shadow-[0_0_6px_rgba(253,224,71,0.55)]"
                  strokeWidth={2}
                />
              ) : (
                <span
                  style={{ width: particle.size, height: particle.size }}
                  className="block rounded-full bg-[#FEF08A] shadow-[0_0_8px_rgba(253,224,71,0.9)]"
                />
              )}
            </span>
          ))}

          {/* Pequenas estrelas brilhantes */}
          {TWINKLE_STARS.map((star, index) => (
            <span
              key={`star-${index}`}
              className="animate-star-twinkle absolute text-[#FDE047]"
              style={
                {
                  top: star.top,
                  left: star.left,
                  '--twinkle-duration': star.duration,
                  '--twinkle-delay': star.delay,
                } as React.CSSProperties
              }
            >
              <FourPointStar
                className="drop-shadow-[0_0_8px_rgba(253,224,71,0.85)]"
                style={{ width: star.size, height: star.size }}
              />
            </span>
          ))}
        </div>

        {/* Elementos natalinos suspensos nos cantos superiores */}
        <div
          className="pointer-events-none absolute top-[4px] left-3 sm:left-5 z-20 animate-ornament-sway"
          aria-hidden="true"
        >
          <svg
            width="28"
            height="48"
            viewBox="0 0 28 48"
            fill="none"
            className="drop-shadow-[0_6px_10px_rgba(0,0,0,0.65)]"
          >
            <line x1="14" y1="0" x2="14" y2="16" stroke="#FDE047" strokeWidth="1.5" />
            <rect x="10.5" y="15" width="7" height="4" rx="1.2" fill="#FDE047" stroke="#92400E" strokeWidth="0.8" />
            <circle cx="14" cy="31" r="11" fill="url(#luxuryRubyBauble)" stroke="#FDE047" strokeWidth="1.3" />
            <path d="M5.5 31C8.5 29 19.5 29 22.5 31" stroke="#FDE047" strokeWidth="1" strokeOpacity="0.7" />
            <circle cx="10.5" cy="26.5" r="2.8" fill="#FFFFFF" fillOpacity="0.45" />
            <defs>
              <radialGradient id="luxuryRubyBauble" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#EF4444" />
                <stop offset="60%" stopColor="#B91C1C" />
                <stop offset="100%" stopColor="#450A0A" />
              </radialGradient>
            </defs>
          </svg>
        </div>

        <div
          className="pointer-events-none absolute top-[4px] right-3 sm:right-5 z-20 animate-ornament-sway"
          style={{ animationDelay: '-1.9s' }}
          aria-hidden="true"
        >
          <svg
            width="28"
            height="48"
            viewBox="0 0 28 48"
            fill="none"
            className="drop-shadow-[0_6px_10px_rgba(0,0,0,0.65)]"
          >
            <line x1="14" y1="0" x2="14" y2="16" stroke="#FDE047" strokeWidth="1.5" />
            <rect x="10.5" y="15" width="7" height="4" rx="1.2" fill="#FDE047" stroke="#92400E" strokeWidth="0.8" />
            <circle cx="14" cy="31" r="11" fill="url(#luxuryGoldBauble)" stroke="#FFFBEB" strokeWidth="1.3" />
            <path d="M5.5 31C8.5 29 19.5 29 22.5 31" stroke="#064E3B" strokeWidth="1" strokeOpacity="0.55" />
            <circle cx="10.5" cy="26.5" r="2.8" fill="#FFFFFF" fillOpacity="0.55" />
            <defs>
              <radialGradient id="luxuryGoldBauble" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#FEF9C3" />
                <stop offset="55%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#78350F" />
              </radialGradient>
            </defs>
          </svg>
        </div>

        {/* Filete superior dourado metálico */}
        <div
          className="relative z-20 h-1 w-full bg-gold-metallic shrink-0 shadow-[0_2px_12px_rgba(245,158,11,0.55)]"
          aria-hidden="true"
        />

        {/* CONTEÚDO PRINCIPAL EM FLUXO CONTÍNUO MOBILE-FIRST */}
        <div className="relative z-20 flex-1 flex flex-col gap-3.5 px-4 sm:px-5 pt-4 pb-4">
          {/* 2. CABEÇALHO LUXUOSO */}
          <header className="flex flex-col items-center text-center">
            <div className="animate-logo-enter">
              <BrandLogo />
            </div>

            {/* Selo visual GRUPO VIP */}
            <div className="animate-seal-enter relative mt-2.5 inline-flex items-center gap-2 px-4 py-1.5 rounded-lg bg-gradient-to-r from-[#042A1F] via-[#064E3B] to-[#042A1F] border border-[#FDE047]/80 shadow-[0_8px_22px_rgba(0,0,0,0.5),0_0_20px_rgba(245,158,11,0.25),inset_0_1px_0_rgba(254,240,138,0.45)] overflow-hidden">
              <span
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#FEF08A]/35 to-transparent animate-gold-sheen"
                aria-hidden="true"
              />
              <CrownIcon className="relative z-10 w-4 h-3 shrink-0" />
              <span className="relative z-10 font-display text-xs font-extrabold tracking-[0.24em] text-[#FDE047] whitespace-nowrap leading-none">
                GRUPO VIP
              </span>
              <CrownIcon className="relative z-10 w-4 h-3 shrink-0" />
            </div>
          </header>

          {/* 3. CAMPANHA DE NATAL — PAINEL RUBI & OURO */}
          <section className="animate-headline-enter relative rounded-2xl bg-gradient-to-br from-[#6B0F1A] via-[#991B1B] to-[#4C0A11] border-2 border-[#FDE047]/90 px-4 py-4 text-center shadow-[0_16px_38px_rgba(0,0,0,0.6),0_0_32px_rgba(245,158,11,0.26),inset_0_1px_0_rgba(254,240,138,0.55)] overflow-hidden">
            {/* Luz dourada central atrás do preço */}
            <div
              className="pointer-events-none absolute inset-x-4 bottom-0 h-24 rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(253,224,71,0.38)_0%,_rgba(245,158,11,0.14)_52%,_transparent_75%)] blur-lg"
              aria-hidden="true"
            />
            <span
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#FEF08A]/25 to-transparent animate-strip-sheen"
              aria-hidden="true"
            />

            <div className="relative z-10 flex items-center justify-center gap-2">
              <TreePine
                className="animate-star-twinkle w-4 h-4 text-[#6EE7B7] shrink-0"
                strokeWidth={2.4}
                aria-hidden="true"
              />
              <h1 className="text-xs sm:text-[13px] font-extrabold tracking-[0.09em] text-[#FEF9C3] uppercase leading-tight text-balance">
                PROMOÇÃO ESPECIAL DE NATAL
              </h1>
              <Snowflake
                className="animate-star-twinkle w-4 h-4 text-[#FDE047] shrink-0"
                strokeWidth={2.4}
                aria-hidden="true"
              />
            </div>

            <div className="relative z-10 mt-2 flex flex-col items-center">
              <span className="text-xs font-bold tracking-[0.18em] text-[#FDE68A] uppercase leading-none">
                OPÇÕES A PARTIR DE
              </span>

              <div className="mt-1.5 flex items-baseline justify-center tabular-nums leading-none drop-shadow-[0_8px_18px_rgba(0,0,0,0.88)]">
                <span className="text-2xl sm:text-[1.7rem] font-extrabold text-[#FEF08A] mr-1.5">
                  R$
                </span>
                <span className="text-[3rem] sm:text-[3.5rem] font-black tracking-tight text-gold-metallic">
                  239,00
                </span>
              </div>
            </div>
          </section>

          {/* 4. PRODUTOS — PALCO ILUMINADO COM AS IMAGENS ORIGINAIS */}
          <section
            aria-label="Produtos em destaque"
            className="relative rounded-2xl bg-gradient-to-b from-[#052E23]/90 via-[#032119]/95 to-[#02140E]/95 border border-[#F59E0B]/55 px-2.5 sm:px-3 pt-4 pb-3 shadow-[0_14px_34px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(253,224,71,0.28)] overflow-hidden"
          >
            {/* Iluminação suave atrás dos produtos */}
            <div
              className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[94%] h-44 rounded-full bg-[radial-gradient(ellipse_at_center,_rgba(254,240,138,0.34)_0%,_rgba(245,158,11,0.16)_38%,_rgba(16,185,129,0.24)_64%,_transparent_82%)] blur-2xl"
              aria-hidden="true"
            />
            {/* Piso luminoso dourado sutil */}
            <div
              className="pointer-events-none absolute bottom-2 inset-x-6 h-3.5 rounded-full bg-gradient-to-r from-transparent via-[#FDE047]/30 to-transparent blur-sm"
              aria-hidden="true"
            />

            <div className="relative z-10 w-full flex items-end justify-center gap-2 sm:gap-3">
              {/* PRODUTO 1 ORIGINAL: T.G. 15 */}
              {!primaryImageError ? (
                <div className="flex-1 max-w-[49%] flex flex-col items-center justify-end">
                  <img
                    src={PRODUCT_PNG_URL}
                    alt="T.G. 15 Tirzepatida 15 mg/0,5mL — Caixa e frasco"
                    referrerPolicy="no-referrer"
                    onError={() => setPrimaryImageError(true)}
                    className="animate-product-float relative z-10 h-[168px] sm:h-[184px] w-auto max-w-full object-contain drop-shadow-[0_16px_22px_rgba(0,0,0,0.72)] select-none"
                  />
                  <div
                    className="-mt-2 w-32 sm:w-36 h-2.5 rounded-full bg-black/55 blur-[5px]"
                    aria-hidden="true"
                  />
                </div>
              ) : (
                <div className="flex-1 max-w-[49%] h-[168px] sm:h-[184px] rounded-xl border border-[#F59E0B]/50 flex flex-col items-center justify-center p-2 text-center bg-[#042A1F]">
                  <PackageCheck className="w-8 h-8 text-[#FDE047] mb-1.5" aria-hidden="true" />
                  <span className="text-xs font-extrabold text-[#FEF9C3]">
                    T.G. 15 Tirzepatida
                  </span>
                </div>
              )}

              {/* PRODUTO 2 ORIGINAL: TIRZEC 15 */}
              {!secondaryImageError ? (
                <div className="flex-1 max-w-[49%] flex flex-col items-center justify-end">
                  <img
                    src={SECOND_PRODUCT_PNG_URL}
                    alt="TIRZEC 15 Tirzepatida 15 mg/0,5 mL — Caixa e 4 frascos"
                    referrerPolicy="no-referrer"
                    onError={() => setSecondaryImageError(true)}
                    style={{ animationDelay: '-2.2s' }}
                    className="animate-product-float relative z-10 h-[168px] sm:h-[184px] w-auto max-w-full object-contain drop-shadow-[0_16px_22px_rgba(0,0,0,0.72)] select-none"
                  />
                  <div
                    className="-mt-2 w-32 sm:w-36 h-2.5 rounded-full bg-black/55 blur-[5px]"
                    aria-hidden="true"
                  />
                </div>
              ) : (
                <div className="flex-1 max-w-[49%] h-[168px] sm:h-[184px] rounded-xl border border-[#F59E0B]/50 flex flex-col items-center justify-center p-2 text-center bg-[#042A1F]">
                  <PackageCheck className="w-8 h-8 text-[#FDE047] mb-1.5" aria-hidden="true" />
                  <span className="text-xs font-extrabold text-[#FEF9C3]">
                    TIRZEC 15 Tirzepatida
                  </span>
                </div>
              )}
            </div>
          </section>

          {/* 5. CHAMADA PARA O GRUPO VIP — PAINEL EXCLUSIVO */}
          <section className="relative rounded-2xl bg-gradient-to-br from-[#064E3B]/95 via-[#032D22]/95 to-[#021C14]/95 border border-[#FDE047]/75 px-4 py-3.5 text-center shadow-[0_12px_28px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(254,240,138,0.35)] overflow-hidden">
            <div
              className="mx-auto mb-2 flex items-center justify-center gap-2"
              aria-hidden="true"
            >
              <span className="h-[1.5px] w-10 bg-gradient-to-r from-transparent to-[#FDE047]" />
              <Sparkles className="w-3.5 h-3.5 text-[#FDE047]" />
              <span className="h-[1.5px] w-10 bg-gradient-to-l from-transparent to-[#FDE047]" />
            </div>
            <h2 className="text-sm sm:text-[15px] font-extrabold tracking-[0.04em] text-[#FDE047] leading-snug text-balance drop-shadow-[0_2px_6px_rgba(0,0,0,0.55)]">
              ENTRE GRATUITAMENTE NO NOSSO GRUPO EXCLUSIVO!
            </h2>
            <p className="mt-1 text-xs sm:text-[13.5px] font-medium text-[#ECFDF5]/95 leading-snug text-balance">
              Fique por dentro das novidades e oportunidades.
            </p>
          </section>

          {/* 6. CAMPO INTERATIVO REFORMULADO */}
          <form
            onSubmit={handleFormSubmit}
            noValidate
            className="relative rounded-2xl bg-gradient-to-b from-[#04241A]/95 to-[#02140E]/95 border-2 border-[#F59E0B]/85 px-3.5 py-3.5 shadow-[0_14px_32px_rgba(0,0,0,0.55),0_0_24px_rgba(245,158,11,0.14),inset_0_1px_0_rgba(254,240,138,0.28)]"
          >
            <label
              htmlFor="consultation-input"
              className="flex items-center gap-2.5 mb-2.5 text-sm sm:text-[15px] font-extrabold text-[#FFFBEB] leading-tight"
            >
              <span className="w-8 h-8 rounded-lg bg-gold-metallic border border-[#FEF08A] flex items-center justify-center shrink-0 shadow-[0_4px_12px_rgba(245,158,11,0.38)]">
                <MessageSquareText
                  className="w-4 h-4 text-[#022C22]"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
              </span>
              <span>Como podemos ajudar você?</span>
            </label>

            <div className="flex items-center gap-2.5">
              <input
                ref={inputRef}
                id="consultation-input"
                type="text"
                value={consultationInput}
                onChange={(e) => {
                  setConsultationInput(e.target.value);
                  if (inputError && e.target.value.trim()) {
                    setInputError(false);
                  }
                }}
                placeholder="Digite sua dúvida ou mensagem..."
                aria-invalid={inputError}
                className={`flex-1 min-w-0 h-11 px-3.5 rounded-xl bg-[#01110C] text-[16px] font-semibold text-[#FFFBEB] placeholder:text-[#A7F3D0]/55 placeholder:font-normal border-2 transition-colors focus:outline-none focus:ring-2 ${
                  inputError
                    ? 'border-[#EF4444] focus:ring-[#EF4444]/40'
                    : 'border-[#D97706] focus:border-[#FDE047] focus:ring-[#F59E0B]/35'
                }`}
              />
              <a
                ref={okLinkRef}
                href={whatsappConsultationUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleOkClick}
                className="inline-flex items-center justify-center gap-1.5 h-11 px-4 sm:px-5 rounded-xl bg-gradient-to-b from-[#22C55E] via-[#16A34A] to-[#0E7A38] border-2 border-[#FDE047] text-white text-sm font-extrabold tracking-wider shadow-[0_6px_18px_rgba(22,163,74,0.45)] hover:brightness-110 hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FDE047] whitespace-nowrap shrink-0"
              >
                <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                <span>ENVIAR</span>
              </a>
            </div>

            {inputError && (
              <p className="mt-2 text-left text-xs font-semibold text-[#FCA5A5] leading-snug">
                Digite sua mensagem acima para continuar no WhatsApp.
              </p>
            )}
          </form>

          {/* 7. BOTÃO PRINCIPAL DE WHATSAPP */}
          <div className="relative pt-1">
            <span
              className="pointer-events-none absolute -inset-1 rounded-2xl bg-[radial-gradient(ellipse_at_center,_rgba(34,197,94,0.5)_0%,_rgba(253,224,71,0.28)_55%,_transparent_75%)] blur-md animate-halo-glow"
              aria-hidden="true"
            />
            <a
              href={WHATSAPP_DIRECT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="animate-cta-pulse group relative flex items-center justify-center gap-3 w-full px-5 py-4 rounded-2xl bg-gradient-to-b from-[#22C55E] via-[#16A34A] to-[#0D7435] border-2 border-[#FDE047] shadow-[0_12px_28px_rgba(0,0,0,0.6),0_0_24px_rgba(34,197,94,0.45),inset_0_1px_0_rgba(255,255,255,0.4)] hover:brightness-110 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(0,0,0,0.7),0_0_32px_rgba(34,197,94,0.6)] active:scale-[0.98] transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FDE047] overflow-hidden"
            >
              <span
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-cta-shimmer"
                aria-hidden="true"
              />
              <WhatsAppIcon className="relative z-10 w-6 h-6 sm:w-7 sm:h-7 text-white shrink-0 drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]" />
              <span className="relative z-10 text-base sm:text-lg font-extrabold tracking-[0.07em] text-white leading-none whitespace-nowrap drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)]">
                CHAME NO WHATSAPP
              </span>
            </a>
          </div>
        </div>

        {/* 9. RODAPÉ VERDE-ESCURO / PRETO COM ACABAMENTO DOURADO */}
        <footer className="relative z-20 bg-[#010B07]/95 border-t border-[#F59E0B]/45 px-5 pt-3.5 pb-20 sm:py-4 text-center flex flex-col items-center gap-1 shrink-0">
          <div className="flex items-center justify-center gap-2">
            <Crown className="w-3.5 h-3.5 text-[#FDE047]" aria-hidden="true" />
            <p className="font-display text-xs sm:text-[13px] font-bold tracking-[0.24em] text-gold-metallic leading-tight">
              BA IMPORTADOS
            </p>
            <Crown className="w-3.5 h-3.5 text-[#FDE047]" aria-hidden="true" />
          </div>
          <p className="text-xs text-[#D1FAE5]/80 font-medium leading-tight">
            Atendimento direto e exclusivo pelo WhatsApp
          </p>
        </footer>
      </main>

      {/* 2. BOTÃO FLUTUANTE DO WHATSAPP — sempre visível em celulares e computadores */}
      <a
        href={WHATSAPP_DIRECT_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chamar no WhatsApp"
        className="animate-whatsapp-float fixed bottom-3.5 right-3.5 sm:bottom-6 sm:right-6 z-50 w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center bg-gradient-to-b from-[#22C55E] via-[#16A34A] to-[#0E7A38] border-2 border-[#FDE047] shadow-[0_12px_28px_rgba(0,0,0,0.65),0_0_26px_rgba(253,224,71,0.5),0_0_38px_rgba(22,163,74,0.55)] hover:brightness-110 active:scale-95 transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FDE047]"
      >
        <span
          className="pointer-events-none absolute -inset-2 rounded-full bg-[radial-gradient(circle,_rgba(253,224,71,0.48)_0%,_rgba(34,197,94,0.35)_55%,_transparent_75%)] blur-sm animate-halo-glow"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#FDE047] animate-whatsapp-pulse"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute inset-0 rounded-full overflow-hidden"
          aria-hidden="true"
        >
          <span className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-cta-shimmer" />
        </span>
        <WhatsAppIcon className="relative z-10 w-8 h-8 sm:w-9 sm:h-9 text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]" />
      </a>
    </div>
  );
}
