import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  BellRing,
  PackageCheck,
  Scale,
  Snowflake,
  TreePine,
} from 'lucide-react';
import { BrandLogo, CrownIcon } from './components/BrandLogo';
import { WhatsAppIcon } from './components/WhatsAppIcon';

const BACKGROUND_IMAGE_URL =
  '/src/assets/images/tg15_tirzepatida_modern_amber_1796834393929.jpg';
const PRODUCT_PNG_URL = '/assets/aistudio/imagem_produto__1__b9db34b8.png';
const SECOND_PRODUCT_PNG_URL = '/assets/aistudio/18_1789092965_33f927_ab3f5b1f.png';

const WHATSAPP_VIP_URL = 'https://chat.whatsapp.com/LorvCafVodrIN0hx5OkgJb';
const WHATSAPP_DIRECT_URL = 'https://wa.me/557199269529';

const CHRISTMAS_SNOWFLAKES = [
  { left: '6%', size: 12, duration: '9.5s', delay: '-1.2s', drift: '14px', opacity: 0.65, gold: false },
  { left: '16%', size: 9, duration: '11.5s', delay: '-5.8s', drift: '-12px', opacity: 0.55, gold: true },
  { left: '27%', size: 13, duration: '10.2s', delay: '-3.1s', drift: '18px', opacity: 0.6, gold: false },
  { left: '39%', size: 10, duration: '12.4s', delay: '-8.4s', drift: '-16px', opacity: 0.5, gold: true },
  { left: '52%', size: 11, duration: '9.8s', delay: '-2.5s', drift: '12px', opacity: 0.62, gold: false },
  { left: '64%', size: 14, duration: '11.8s', delay: '-6.9s', drift: '-14px', opacity: 0.58, gold: true },
  { left: '76%', size: 10, duration: '10.6s', delay: '-4.2s', drift: '16px', opacity: 0.65, gold: false },
  { left: '87%', size: 12, duration: '9.2s', delay: '-7.6s', drift: '-15px', opacity: 0.6, gold: true },
  { left: '94%', size: 9, duration: '12.0s', delay: '-0.8s', drift: '-10px', opacity: 0.5, gold: false },
];

export default function App() {
  const [primaryImageError, setPrimaryImageError] = useState(false);
  const [secondaryImageError, setSecondaryImageError] = useState(false);
  const [clickedFullGroups, setClickedFullGroups] = useState<
    Record<number, boolean>
  >({});
  const [fullNoticeGroup, setFullNoticeGroup] = useState<number | null>(null);
  const [weightGoal, setWeightGoal] = useState('');
  const [weightError, setWeightError] = useState(false);
  const weightInputRef = useRef<HTMLInputElement>(null);
  const weightOkLinkRef = useRef<HTMLAnchorElement>(null);

  const trimmedWeight = weightGoal.trim();
  const formattedWeight = trimmedWeight
    ? /\b(kg|quilo|quilos|kilo|kilos)\b/i.test(trimmedWeight)
      ? trimmedWeight
      : `${trimmedWeight} kg`
    : '';
  const whatsappWeightMessage = formattedWeight
    ? `Olá! Eu quero perder ${formattedWeight}`
    : '';
  const whatsappWeightUrl = whatsappWeightMessage
    ? `${WHATSAPP_DIRECT_URL}?text=${encodeURIComponent(whatsappWeightMessage)}`
    : WHATSAPP_DIRECT_URL;

  const handleFullGroupClick = (groupNumber: 1 | 2) => {
    setClickedFullGroups((prev) => ({ ...prev, [groupNumber]: true }));
    setFullNoticeGroup(groupNumber);
  };

  const handleWeightSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!trimmedWeight) {
      setWeightError(true);
      weightInputRef.current?.focus();
      return;
    }
    setWeightError(false);
    weightOkLinkRef.current?.click();
  };

  const handleWeightOkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!trimmedWeight) {
      e.preventDefault();
      setWeightError(true);
      weightInputRef.current?.focus();
    } else {
      setWeightError(false);
    }
  };

  return (
    <div className="min-h-[100dvh] w-full max-w-[100vw] bg-[#1B0B04] bg-[radial-gradient(ellipse_at_top,_#4E220B_0%,_#240E04_50%,_#140702_100%)] flex flex-col items-center justify-center sm:py-[clamp(10px,2dvh,22px)] sm:px-4">
      {/* Main modern single-screen card */}
      <main className="relative w-full min-h-[100dvh] sm:min-h-0 sm:h-[min(95dvh,860px)] max-w-[480px] bg-ivory-modern sm:rounded-[28px] sm:border sm:border-[#F59E0B]/45 sm:shadow-[0_28px_80px_rgba(0,0,0,0.6),0_0_50px_rgba(245,158,11,0.16)] flex flex-col justify-between overflow-hidden">
        {/* Plano de fundo transparente usando a imagem de estúdio atual */}
        <div
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          aria-hidden="true"
        >
          <img
            src={BACKGROUND_IMAGE_URL}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-[0.22] scale-105 blur-[1.5px]"
          />
          {/* Véu suave em marfim para manter leitura nítida sobre o fundo */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#FFFDF9]/85 via-[#FDF6E9]/55 to-[#FAEED6]/90" />
        </div>

        {/* Animação natalina sutil de flocos de neve e estrelas douradas */}
        <div
          className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
          aria-hidden="true"
        >
          {CHRISTMAS_SNOWFLAKES.map((flake, index) => (
            <span
              key={index}
              className="animate-snow-fall absolute -top-6 select-none"
              style={
                {
                  left: flake.left,
                  '--snow-duration': flake.duration,
                  '--snow-delay': flake.delay,
                  '--snow-drift': flake.drift,
                  '--snow-opacity': flake.opacity,
                } as React.CSSProperties
              }
            >
              <Snowflake
                style={{ width: flake.size, height: flake.size }}
                className={
                  flake.gold
                    ? 'text-[#F59E0B] drop-shadow-[0_0_4px_rgba(245,158,11,0.45)]'
                    : 'text-white drop-shadow-[0_1px_3px_rgba(43,18,6,0.22)]'
                }
                strokeWidth={2.2}
              />
            </span>
          ))}
        </div>

        {/* Enfeites natalinos discretos nos cantos superiores */}
        <div
          className="pointer-events-none absolute top-[3px] left-3 sm:left-4 z-20 animate-ornament-sway"
          aria-hidden="true"
        >
          <svg
            width="22"
            height="34"
            viewBox="0 0 22 34"
            fill="none"
            className="drop-shadow-[0_3px_6px_rgba(43,18,6,0.25)]"
          >
            <line x1="11" y1="0" x2="11" y2="11" stroke="#B45309" strokeWidth="1.4" />
            <rect x="8.5" y="10" width="5" height="3" rx="1" fill="#FDE047" stroke="#92400E" strokeWidth="0.8" />
            <circle cx="11" cy="21.5" r="8.5" fill="url(#baubleCrimson)" stroke="#FDE047" strokeWidth="1.2" />
            <circle cx="8.5" cy="18.5" r="2.2" fill="#FFFFFF" fillOpacity="0.45" />
            <defs>
              <radialGradient id="baubleCrimson" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#EF4444" />
                <stop offset="65%" stopColor="#B91C1C" />
                <stop offset="100%" stopColor="#7F1D1D" />
              </radialGradient>
            </defs>
          </svg>
        </div>

        <div
          className="pointer-events-none absolute top-[3px] right-3 sm:right-4 z-20 animate-ornament-sway"
          style={{ animationDelay: '-1.8s' }}
          aria-hidden="true"
        >
          <svg
            width="22"
            height="34"
            viewBox="0 0 22 34"
            fill="none"
            className="drop-shadow-[0_3px_6px_rgba(43,18,6,0.25)]"
          >
            <line x1="11" y1="0" x2="11" y2="11" stroke="#B45309" strokeWidth="1.4" />
            <rect x="8.5" y="10" width="5" height="3" rx="1" fill="#FDE047" stroke="#92400E" strokeWidth="0.8" />
            <circle cx="11" cy="21.5" r="8.5" fill="url(#baubleGold)" stroke="#FEF08A" strokeWidth="1.2" />
            <circle cx="8.5" cy="18.5" r="2.2" fill="#FFFFFF" fillOpacity="0.55" />
            <defs>
              <radialGradient id="baubleGold" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stopColor="#FEF08A" />
                <stop offset="60%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#B45309" />
              </radialGradient>
            </defs>
          </svg>
        </div>

        {/* Top honey-amber accent bar */}
        <div
          className="relative z-10 h-[3px] w-full bg-amber-metallic shrink-0"
          aria-hidden="true"
        />

        {/* TOPO & CHAMADA PRINCIPAL */}
        <section className="relative z-10 px-[clamp(14px,4vw,24px)] pt-[clamp(6px,1dvh,13px)] pb-[clamp(2px,0.5dvh,6px)] text-center flex flex-col justify-center">
          {/* Logo BA IMPORTADOS + Selo VIP */}
          <header className="relative flex flex-col items-center">
            <div className="animate-logo-enter">
              <BrandLogo />
            </div>

            {/* Selo moderno em espresso + coroa dourada */}
            <div className="animate-seal-enter mt-[clamp(3px,0.55dvh,7px)] inline-flex items-center gap-1.5 px-3 py-[clamp(2px,0.4dvh,4px)] rounded-md bg-[#2B1206] border border-[#F59E0B]/75 shadow-[0_4px_12px_rgba(43,18,6,0.18)]">
              <CrownIcon className="w-3.5 h-2.5 shrink-0" />
              <span className="font-display text-[clamp(9px,1.2dvh,11px)] font-bold tracking-[0.2em] text-[#FDE047] whitespace-nowrap leading-none">
                GRUPO VIP
              </span>
            </div>
          </header>

          {/* CHAMADA PRINCIPAL */}
          <div className="animate-headline-enter relative mt-[clamp(4px,0.75dvh,9px)] flex flex-col items-center">
            <p className="text-[clamp(11.5px,1.6dvh,14.5px)] font-semibold text-[#6B3A1E] tracking-tight leading-tight">
              Tá procurando um
            </p>

            {/* Faixa âmbar-dourada moderna */}
            <div className="relative my-[clamp(3px,0.5dvh,6px)] px-[clamp(16px,4.5vw,24px)] py-[clamp(3px,0.55dvh,7px)] rounded-xl bg-amber-metallic shadow-[0_8px_20px_rgba(217,119,6,0.32),inset_0_1px_1px_rgba(255,255,255,0.75)] border border-[#FEF08A] overflow-hidden">
              <span
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent animate-gold-sheen"
                aria-hidden="true"
              />
              <h1 className="relative z-10 font-display text-[clamp(1.1rem,2.65dvh,1.68rem)] font-extrabold tracking-[0.11em] text-[#240D03] leading-none whitespace-nowrap">
                GRUPO VIP
              </h1>
            </div>

            {/* PROMOÇÃO DE NATAL + VALOR EM DESTAQUE */}
            <div className="relative mt-[clamp(4px,0.7dvh,8px)] w-full max-w-[385px] rounded-xl bg-gradient-to-r from-[#7F1D1D] via-[#991B1B] to-[#7F1D1D] border border-[#FDE047]/85 px-[clamp(10px,3vw,16px)] py-[clamp(6px,0.95dvh,10px)] shadow-[0_8px_22px_rgba(127,29,29,0.32),inset_0_1px_0_rgba(254,240,138,0.4)] overflow-hidden">
              <span
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#FEF08A]/30 to-transparent animate-strip-sheen"
                aria-hidden="true"
              />
              <div className="relative z-10 flex items-center justify-center gap-1.5">
                <TreePine
                  className="animate-holiday-twinkle w-[clamp(12px,1.65dvh,15px)] h-[clamp(12px,1.65dvh,15px)] text-[#86EFAC] shrink-0"
                  strokeWidth={2.3}
                  aria-hidden="true"
                />
                <p className="text-[clamp(9.5px,1.35dvh,12.5px)] font-extrabold tracking-[0.025em] text-[#FEF9C3] uppercase leading-none whitespace-nowrap">
                  Promoção de Natal até o dia 15/12
                </p>
                <Snowflake
                  className="animate-holiday-twinkle w-[clamp(11px,1.55dvh,14px)] h-[clamp(11px,1.55dvh,14px)] text-[#FDE047] shrink-0"
                  strokeWidth={2.3}
                  aria-hidden="true"
                />
              </div>
              <div className="relative z-10 mt-1.5 flex flex-col items-center">
                <span className="text-[clamp(9px,1.2dvh,11px)] font-bold tracking-[0.14em] text-[#FEF3C7]/95 uppercase leading-none">
                  OPÇÕES A PARTIR DE
                </span>
                <p className="mt-0.5 font-extrabold tracking-tight text-[#FDE047] tabular-nums leading-none whitespace-nowrap drop-shadow-[0_3px_10px_rgba(0,0,0,0.5)]">
                  <span className="text-[clamp(1rem,2.1dvh,1.3rem)] font-extrabold text-[#FEF08A] mr-1">
                    R$
                  </span>
                  <span className="text-[clamp(1.75rem,4dvh,2.5rem)] font-black">
                    239,00
                  </span>
                </p>
              </div>
            </div>

            {/* TEXTO DE CONVITE — Cartão editorial elegante harmonizado com a identidade visual */}
            <div className="mt-[clamp(5px,0.8dvh,9px)] mx-auto w-full max-w-[385px] rounded-xl bg-gradient-to-r from-[#FFFDF9]/95 via-[#FEF5DF]/95 to-[#FFFDF9]/95 backdrop-blur-sm border border-[#F59E0B]/55 px-[clamp(10px,3vw,16px)] py-[clamp(5px,0.75dvh,8px)] shadow-[0_6px_18px_rgba(74,31,10,0.09),inset_0_1px_0_rgba(255,255,255,0.95)]">
              <div
                className="mx-auto mb-1 h-[2px] w-12 rounded-full bg-gradient-to-r from-transparent via-[#D97706] to-transparent"
                aria-hidden="true"
              />
              <p className="text-[clamp(10.5px,1.42dvh,13px)] leading-snug text-[#4A220D] font-semibold text-balance">
                Entre{' '}
                <span className="font-extrabold text-[#B45309]">
                  gratuitamente
                </span>{' '}
                no nosso grupo exclusivo e fique por dentro das{' '}
                <span className="font-extrabold text-[#2B1206]">
                  melhores ofertas, novidades e oportunidades!
                </span>
              </p>
            </div>
          </div>
        </section>

        {/* SEÇÃO CENTRAL: PNG DO PRODUTO + PREÇO + PERGUNTA EM DESTAQUE */}
        <section className="relative z-10 px-[clamp(14px,4vw,22px)] pt-[clamp(4px,0.6dvh,8px)] pb-[clamp(8px,1.25dvh,15px)] flex-1 flex flex-col justify-center gap-[clamp(8px,1.35dvh,15px)]">
          {/* PRODUTOS PNG EM DESTAQUE LADO A LADO COM LEVE ANIMAÇÃO DE FLUTUAÇÃO */}
          <div className="relative flex items-center justify-center">
            {/* Brilho âmbar suave atrás dos produtos recortados */}
            <div
              className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[clamp(230px,74vw,370px)] h-[clamp(105px,15dvh,155px)] rounded-full bg-[radial-gradient(circle,_rgba(251,191,36,0.42)_0%,_rgba(245,158,11,0.16)_55%,_transparent_75%)] blur-xl"
              aria-hidden="true"
            />

            <div className="relative z-10 w-full flex items-end justify-center gap-[clamp(8px,2.5vw,16px)] -my-[clamp(4px,0.75dvh,8px)]">
              {/* PRODUTO 1: T.G. 15 */}
              {!primaryImageError ? (
                <div className="flex-1 max-w-[47%] flex flex-col items-center">
                  <img
                    src={PRODUCT_PNG_URL}
                    alt="T.G. 15 Tirzepatida 15 mg/0,5mL — Caixa e frasco"
                    referrerPolicy="no-referrer"
                    onError={() => setPrimaryImageError(true)}
                    className="animate-product-float relative z-10 h-[clamp(112px,17dvh,172px)] w-auto max-w-full object-contain drop-shadow-[0_12px_16px_rgba(43,18,6,0.28)] select-none"
                  />
                  <div
                    className="-mt-2.5 w-[clamp(105px,30vw,155px)] h-2.5 rounded-full bg-[#2B1206]/24 blur-[5px]"
                    aria-hidden="true"
                  />
                </div>
              ) : (
                <div className="flex-1 max-w-[47%] h-[clamp(112px,17dvh,172px)] rounded-2xl border border-[#F59E0B]/50 flex flex-col items-center justify-center p-2 text-center bg-gradient-to-b from-[#FEF3C7] to-[#FDE68A]">
                  <PackageCheck className="w-7 h-7 text-[#B45309] mb-1" aria-hidden="true" />
                  <span className="text-[11px] font-extrabold text-[#2B1206]">
                    T.G. 15 Tirzepatida
                  </span>
                </div>
              )}

              {/* PRODUTO 2: TIRZEC 15 */}
              {!secondaryImageError ? (
                <div className="flex-1 max-w-[47%] flex flex-col items-center">
                  <img
                    src={SECOND_PRODUCT_PNG_URL}
                    alt="TIRZEC 15 Tirzepatida 15 mg/0,5 mL — Caixa e 4 frascos"
                    referrerPolicy="no-referrer"
                    onError={() => setSecondaryImageError(true)}
                    style={{ animationDelay: '-2.2s' }}
                    className="animate-product-float relative z-10 h-[clamp(112px,17dvh,172px)] w-auto max-w-full object-contain drop-shadow-[0_12px_16px_rgba(43,18,6,0.28)] select-none"
                  />
                  <div
                    className="-mt-2.5 w-[clamp(105px,30vw,155px)] h-2.5 rounded-full bg-[#2B1206]/24 blur-[5px]"
                    aria-hidden="true"
                  />
                </div>
              ) : (
                <div className="flex-1 max-w-[47%] h-[clamp(112px,17dvh,172px)] rounded-2xl border border-[#F59E0B]/50 flex flex-col items-center justify-center p-2 text-center bg-gradient-to-b from-[#FEF3C7] to-[#FDE68A]">
                  <PackageCheck className="w-7 h-7 text-[#B45309] mb-1" aria-hidden="true" />
                  <span className="text-[11px] font-extrabold text-[#2B1206]">
                    TIRZEC 15 Tirzepatida
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* PERGUNTA INTERATIVA EM DESTAQUE: QUANTOS KILOS VOCÊ QUER PERDER? */}
          <form
            onSubmit={handleWeightSubmit}
            noValidate
            className="w-full rounded-2xl bg-white/95 backdrop-blur-md border-2 border-[#F59E0B] px-[clamp(12px,3.2vw,16px)] py-[clamp(10px,1.4dvh,14px)] shadow-[0_12px_28px_rgba(217,119,6,0.22),inset_0_1px_0_rgba(255,255,255,1)]"
          >
            <div className="flex items-center justify-between gap-2 mb-[clamp(6px,0.9dvh,9px)]">
              <label
                htmlFor="weight-goal-input"
                className="flex items-center gap-2 text-[clamp(13px,1.85dvh,17px)] font-extrabold text-[#2B1206] leading-tight"
              >
                <span className="w-[clamp(26px,3.6dvh,32px)] h-[clamp(26px,3.6dvh,32px)] rounded-lg bg-gradient-to-br from-[#FDE047] to-[#F59E0B] border border-[#D97706]/40 flex items-center justify-center shrink-0 shadow-xs">
                  <Scale
                    className="w-[clamp(14px,1.95dvh,18px)] h-[clamp(14px,1.95dvh,18px)] text-[#240D03]"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                </span>
                <span>Quantos kilos você quer perder?</span>
              </label>
            </div>

            <div className="flex items-center gap-2.5">
              <input
                ref={weightInputRef}
                id="weight-goal-input"
                type="text"
                inputMode="decimal"
                value={weightGoal}
                onChange={(e) => {
                  setWeightGoal(e.target.value);
                  if (weightError && e.target.value.trim()) {
                    setWeightError(false);
                  }
                }}
                placeholder="Digite aqui (ex: 10 kg)"
                aria-invalid={weightError}
                className={`flex-1 min-w-0 h-[clamp(38px,5dvh,46px)] px-3.5 rounded-xl bg-[#FFFBF2] text-[16px] font-bold text-[#2B1206] placeholder:text-[#9A6B4C]/75 placeholder:font-medium border-2 transition-colors focus:outline-none focus:ring-2 ${
                  weightError
                    ? 'border-[#DC2626] focus:ring-[#DC2626]/35'
                    : 'border-[#E6B34B] focus:border-[#D97706] focus:ring-[#F59E0B]/35'
                }`}
              />
              <a
                ref={weightOkLinkRef}
                href={whatsappWeightUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWeightOkClick}
                className="inline-flex items-center justify-center gap-1.5 h-[clamp(38px,5dvh,46px)] px-5 rounded-xl bg-gradient-to-b from-[#16A34A] to-[#0E7A38] border-2 border-[#FBBF24]/80 text-white text-sm sm:text-base font-extrabold tracking-wider shadow-[0_6px_16px_rgba(22,163,74,0.35)] hover:brightness-110 active:scale-[0.97] transition-all duration-150 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F59E0B] whitespace-nowrap shrink-0"
              >
                <WhatsAppIcon className="w-4 h-4 sm:w-5 sm:h-5 text-white shrink-0" />
                <span>OK</span>
              </a>
            </div>

            {weightError && (
              <p className="mt-1.5 text-left text-[11px] font-bold text-[#B91C1C] leading-none">
                Digite quantos kilos você quer perder para continuar.
              </p>
            )}
          </form>
        </section>

        {/* DOCK INFERIOR MODERNO EM ESPRESSO PROFUNDO & ÂMBAR */}
        <section className="relative z-10 bg-gradient-to-b from-[#2E1306] via-[#220D03] to-[#160802] rounded-t-[24px] border-t border-[#F59E0B]/55 px-[clamp(14px,4vw,24px)] pt-[clamp(8px,1.25dvh,14px)] pb-[clamp(7px,1.2dvh,14px)] text-center flex flex-col items-center justify-center shrink-0 shadow-[0_-10px_30px_rgba(43,18,6,0.18)]">
          {/* CHAMADA FINAL ou AVISO DE GRUPO CHEIO */}
          {fullNoticeGroup !== null ? (
            <div
              role="status"
              aria-live="polite"
              className="relative inline-flex items-center justify-center gap-2 px-3.5 py-[clamp(4px,0.6dvh,6px)] rounded-md bg-[#7F1D1D]/95 border border-[#FCA5A5]/70 mb-[clamp(6px,0.9dvh,10px)] shadow-[0_4px_14px_rgba(127,29,29,0.45)]"
            >
              <AlertTriangle
                className="relative z-10 w-[clamp(12px,1.6dvh,15px)] h-[clamp(12px,1.6dvh,15px)] text-[#FEF08A] shrink-0"
                strokeWidth={2.3}
                aria-hidden="true"
              />
              <span className="relative z-10 text-[clamp(9.5px,1.28dvh,11.5px)] font-extrabold tracking-[0.07em] text-[#FEF2F2] whitespace-nowrap leading-none">
                GRUPO CHEIO
              </span>
            </div>
          ) : (
            <div className="relative inline-flex items-center justify-center gap-2 px-3.5 py-[clamp(3px,0.5dvh,5px)] rounded-md bg-[#4A1F0A]/75 border border-[#F59E0B]/45 mb-[clamp(5px,0.85dvh,10px)] overflow-hidden">
              <span
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#FDE047]/25 to-transparent animate-strip-sheen"
                aria-hidden="true"
              />
              <BellRing
                className="relative z-10 w-[clamp(11px,1.5dvh,14px)] h-[clamp(11px,1.5dvh,14px)] text-[#FBBF24] shrink-0"
                strokeWidth={2.2}
                aria-hidden="true"
              />
              <span className="relative z-10 text-[clamp(9.5px,1.28dvh,11.5px)] font-extrabold tracking-[0.07em] text-[#FFFDF8] whitespace-nowrap leading-none">
                ENTRE NO GRUPO E NÃO PERCA!
              </span>
            </div>
          )}

          {/* BOTÕES DE REDIRECIONAMENTO */}
          <div className="w-full flex flex-col gap-[clamp(6px,0.9dvh,9px)]">
            {/* OPÇÕES DOS GRUPOS 1, 2 E 3 */}
            <div className="grid grid-cols-3 gap-[clamp(5px,1.5vw,8px)] w-full">
              {/* GRUPO 1 */}
              <button
                type="button"
                onClick={() => handleFullGroupClick(1)}
                className={`relative flex flex-col items-center justify-center px-1.5 py-[clamp(7px,1.1dvh,11px)] rounded-xl border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FDE047] ${
                  clickedFullGroups[1]
                    ? 'bg-[#3B1808]/95 border-[#FCA5A5]/55 text-[#FCA5A5] shadow-inner'
                    : 'bg-gradient-to-b from-[#FDE047] via-[#F59E0B] to-[#D97706] border-[#FEF08A] text-[#240D03] shadow-[0_6px_18px_rgba(245,158,11,0.32),inset_0_1px_1px_rgba(255,255,255,0.7)] hover:brightness-105 active:scale-[0.97]'
                }`}
              >
                <span
                  className={`text-[clamp(8px,1.05dvh,9.5px)] font-bold tracking-[0.06em] uppercase leading-none whitespace-nowrap ${
                    clickedFullGroups[1] ? 'text-[#FECACA]/80' : 'text-[#4A1F0A]'
                  }`}
                >
                  {clickedFullGroups[1] ? 'GRUPO 1' : 'ENTRE NO'}
                </span>
                <span className="mt-1 text-[clamp(11.5px,1.65dvh,14.5px)] font-extrabold tracking-wide leading-none whitespace-nowrap">
                  {clickedFullGroups[1] ? 'CHEIO' : 'GRUPO 1'}
                </span>
              </button>

              {/* GRUPO 2 */}
              <button
                type="button"
                onClick={() => handleFullGroupClick(2)}
                className={`relative flex flex-col items-center justify-center px-1.5 py-[clamp(7px,1.1dvh,11px)] rounded-xl border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FDE047] ${
                  clickedFullGroups[2]
                    ? 'bg-[#3B1808]/95 border-[#FCA5A5]/55 text-[#FCA5A5] shadow-inner'
                    : 'bg-gradient-to-b from-[#FDE047] via-[#F59E0B] to-[#D97706] border-[#FEF08A] text-[#240D03] shadow-[0_6px_18px_rgba(245,158,11,0.32),inset_0_1px_1px_rgba(255,255,255,0.7)] hover:brightness-105 active:scale-[0.97]'
                }`}
              >
                <span
                  className={`text-[clamp(8px,1.05dvh,9.5px)] font-bold tracking-[0.06em] uppercase leading-none whitespace-nowrap ${
                    clickedFullGroups[2] ? 'text-[#FECACA]/80' : 'text-[#4A1F0A]'
                  }`}
                >
                  {clickedFullGroups[2] ? 'GRUPO 2' : 'ENTRE NO'}
                </span>
                <span className="mt-1 text-[clamp(11.5px,1.65dvh,14.5px)] font-extrabold tracking-wide leading-none whitespace-nowrap">
                  {clickedFullGroups[2] ? 'CHEIO' : 'GRUPO 2'}
                </span>
              </button>

              {/* GRUPO 3 (Redireciona para o grupo oficial do WhatsApp) */}
              <div className="relative">
                <span
                  className={`pointer-events-none absolute -inset-1 rounded-xl bg-[radial-gradient(ellipse_at_center,_rgba(251,191,36,0.5)_0%,_rgba(245,158,11,0.25)_55%,_transparent_75%)] blur-sm animate-halo-glow ${
                    fullNoticeGroup !== null ? 'opacity-100' : 'opacity-65'
                  }`}
                  aria-hidden="true"
                />
                <a
                  href={WHATSAPP_VIP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="animate-cta-pulse relative flex flex-col items-center justify-center w-full h-full px-1.5 py-[clamp(7px,1.1dvh,11px)] rounded-xl bg-gradient-to-b from-[#FDE047] via-[#F59E0B] to-[#D97706] border-2 border-[#FEF08A] text-[#240D03] shadow-[0_8px_22px_rgba(245,158,11,0.42),inset_0_1px_1px_rgba(255,255,255,0.75)] hover:brightness-105 active:scale-[0.97] transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FDE047] overflow-hidden"
                >
                  <span
                    className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent animate-cta-shimmer"
                    aria-hidden="true"
                  />
                  <span className="relative z-10 text-[clamp(8px,1.05dvh,9.5px)] font-bold tracking-[0.06em] text-[#4A1F0A] uppercase leading-none whitespace-nowrap">
                    ENTRE NO
                  </span>
                  <span className="relative z-10 mt-1 text-[clamp(11.5px,1.65dvh,14.5px)] font-extrabold tracking-wide text-[#240D03] leading-none whitespace-nowrap">
                    GRUPO 3
                  </span>
                </a>
              </div>
            </div>

            {/* BOTÃO 2: CHAME NO WHATSAPP (Verde WhatsApp com detalhe dourado) */}
            <a
              href={WHATSAPP_DIRECT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center justify-center gap-2.5 w-full px-4 py-[clamp(6px,0.95dvh,10px)] rounded-xl bg-gradient-to-b from-[#16A34A] to-[#0E7A38] border border-[#FBBF24]/70 shadow-[0_6px_18px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.28)] hover:brightness-110 active:scale-[0.98] transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FDE047]"
            >
              <WhatsAppIcon className="w-[clamp(17px,2.3dvh,21px)] h-[clamp(17px,2.3dvh,21px)] text-white shrink-0 drop-shadow" />
              <span className="text-[clamp(12px,1.68dvh,14.5px)] font-extrabold tracking-[0.07em] text-white leading-none whitespace-nowrap">
                CHAME NO WHATSAPP
              </span>
            </a>
          </div>

          {/* RODAPÉ */}
          <footer className="mt-[clamp(5px,0.85dvh,10px)] pt-[clamp(4px,0.65dvh,7px)] border-t border-[#F59E0B]/20 w-full px-14 sm:px-0 flex flex-col items-center gap-0.5">
            <p className="font-display text-[clamp(9.5px,1.3dvh,11.5px)] font-bold tracking-[0.22em] text-[#FDE047] leading-tight">
              BA IMPORTADOS
            </p>
            <p className="text-[clamp(8.5px,1.1dvh,10px)] text-[#FEF3C7]/75 font-medium leading-tight">
              Participação gratuita • Grupo exclusivo no WhatsApp
            </p>
          </footer>
        </section>
      </main>

      {/* WHATSAPP FLUTUANTE */}
      <a
        href={WHATSAPP_DIRECT_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chamar no WhatsApp"
        className="animate-whatsapp-float fixed bottom-2.5 right-2.5 sm:bottom-6 sm:right-6 z-50 w-13 h-13 sm:w-16 sm:h-16 rounded-full flex items-center justify-center bg-gradient-to-b from-[#22C55E] via-[#16A34A] to-[#0E7A38] border-2 border-[#FDE047] shadow-[0_8px_24px_rgba(0,0,0,0.45),0_0_24px_rgba(251,191,36,0.45),0_0_36px_rgba(22,163,74,0.5)] hover:brightness-110 active:scale-95 transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FDE047]"
      >
        <span
          className="pointer-events-none absolute -inset-2 rounded-full bg-[radial-gradient(circle,_rgba(253,224,71,0.45)_0%,_rgba(34,197,94,0.32)_55%,_transparent_75%)] blur-sm animate-halo-glow"
          aria-hidden="true"
        />
        <span
          className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#FDE047] animate-whatsapp-pulse"
          aria-hidden="true"
        />
        <WhatsAppIcon className="relative z-10 w-8 h-8 sm:w-9 sm:h-9 text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]" />
      </a>
    </div>
  );
}
