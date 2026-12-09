import React, { useState } from 'react';
import {
  AlertTriangle,
  BellRing,
  Tag,
  Zap,
  PackageCheck,
  Compass,
} from 'lucide-react';
import { BrandLogo, CrownIcon } from './components/BrandLogo';
import { WhatsAppIcon } from './components/WhatsAppIcon';

const BACKGROUND_IMAGE_URL =
  '/src/assets/images/tg15_tirzepatida_modern_amber_1796834393929.jpg';
const PRODUCT_PNG_URL = '/assets/aistudio/imagem_produto__1__b9db34b8.png';

const WHATSAPP_VIP_URL = 'https://chat.whatsapp.com/LorvCafVodrIN0hx5OkgJb';
const WHATSAPP_DIRECT_URL = 'https://wa.me/557199269529';

const BENEFITS = [
  {
    id: 'promocoes',
    title: 'PROMOÇÕES EXCLUSIVAS',
    icon: Tag,
  },
  {
    id: 'novidades',
    title: 'NOVIDADES EM PRIMEIRA MÃO',
    icon: Zap,
  },
  {
    id: 'produtos',
    title: 'PRODUTOS E INFORMAÇÕES',
    icon: PackageCheck,
  },
  {
    id: 'dicas',
    title: 'DICAS E ORIENTAÇÕES',
    icon: Compass,
  },
] as const;

export default function App() {
  const [imageError, setImageError] = useState(false);
  const [clickedFullGroups, setClickedFullGroups] = useState<
    Record<number, boolean>
  >({});
  const [fullNoticeGroup, setFullNoticeGroup] = useState<number | null>(null);

  const handleFullGroupClick = (groupNumber: 1 | 2) => {
    setClickedFullGroups((prev) => ({ ...prev, [groupNumber]: true }));
    setFullNoticeGroup(groupNumber);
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

            <p className="text-[clamp(13.5px,1.88dvh,18px)] font-extrabold text-[#2B1206] leading-snug text-balance max-w-[360px]">
              com as melhores{' '}
              <span className="text-amber-metallic font-extrabold underline decoration-[#F59E0B]/80 decoration-2 underline-offset-3">
                PROMOÇÕES
              </span>{' '}
              de canetas?
            </p>

            {/* TEXTO DE CONVITE */}
            <p className="mt-[clamp(2px,0.5dvh,6px)] mx-auto max-w-[370px] text-[clamp(10px,1.38dvh,12.5px)] leading-snug text-[#5C3118] font-medium text-balance">
              Entre gratuitamente no nosso grupo exclusivo e fique por dentro das
              melhores ofertas, novidades e oportunidades!
            </p>
          </div>
        </section>

        {/* SEÇÃO CENTRAL: PNG MAIOR DO PRODUTO COM ANIMAÇÃO + PREÇO + 4 BENEFÍCIOS */}
        <section className="relative z-10 px-[clamp(12px,3.4vw,20px)] pt-[clamp(2px,0.4dvh,6px)] pb-[clamp(7px,1.1dvh,13px)] flex-1 flex flex-col justify-center">
          {/* PRODUTO PNG EM DESTAQUE MAIOR COM LEVE ANIMAÇÃO DE FLUTUAÇÃO */}
          <div className="relative flex flex-col items-center justify-center mb-[clamp(5px,0.85dvh,10px)]">
            {/* Brilho âmbar suave atrás do produto recortado */}
            <div
              className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[clamp(190px,56vw,290px)] h-[clamp(110px,16dvh,165px)] rounded-full bg-[radial-gradient(circle,_rgba(251,191,36,0.38)_0%,_rgba(245,158,11,0.14)_55%,_transparent_75%)] blur-xl"
              aria-hidden="true"
            />

            {!imageError ? (
              <div className="relative z-10 flex flex-col items-center -my-[clamp(6px,1dvh,12px)]">
                <img
                  src={PRODUCT_PNG_URL}
                  alt="T.G. 15 Tirzepatida 15 mg/0,5mL — Caixa e frasco"
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="animate-product-float relative z-10 h-[clamp(164px,24.5dvh,236px)] w-auto max-w-[92%] object-contain drop-shadow-[0_14px_18px_rgba(43,18,6,0.28)] select-none"
                />
                {/* Leve sombreado de contato abaixo do produto */}
                <div
                  className="-mt-4 w-[clamp(145px,44vw,225px)] h-3 rounded-full bg-[#2B1206]/24 blur-[6px]"
                  aria-hidden="true"
                />
              </div>
            ) : (
              <div className="w-[clamp(180px,54vw,260px)] h-[clamp(130px,20dvh,190px)] rounded-2xl border border-[#F59E0B]/50 flex flex-col items-center justify-center p-3 text-center bg-gradient-to-b from-[#FEF3C7] to-[#FDE68A]">
                <PackageCheck className="w-8 h-8 text-[#B45309] mb-1" aria-hidden="true" />
                <span className="text-xs font-extrabold text-[#2B1206]">
                  T.G. 15 Tirzepatida
                </span>
              </div>
            )}

            {/* DESTAQUE DE PREÇO logo abaixo do PNG */}
            <div className="relative z-20 mt-[clamp(4px,0.65dvh,8px)] inline-flex items-center justify-center px-[clamp(13px,3.8vw,20px)] py-[clamp(4px,0.6dvh,7px)] rounded-lg bg-[#2B1206] border border-[#FBBF24] shadow-[0_6px_18px_rgba(43,18,6,0.32)]">
              <span className="text-[clamp(9.5px,1.3dvh,12px)] font-extrabold tracking-[0.05em] text-[#FFFDF8] tabular-nums whitespace-nowrap leading-none">
                OPÇÕES A PARTIR DE{' '}
                <span className="text-[#FDE047] text-[clamp(10.5px,1.5dvh,13.5px)]">
                  R$ 229,00
                </span>
              </span>
            </div>
          </div>

          {/* 4 CARTÕES DE BENEFÍCIOS MODERNOS (2x2 Bento) */}
          <div className="grid grid-cols-2 gap-[clamp(5px,0.75dvh,8px)]">
            {BENEFITS.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={benefit.id}
                  style={{ animationDelay: `${index * 0.55}s` }}
                  className="animate-card-float flex items-center gap-[clamp(6px,1.5vw,9px)] px-[clamp(7px,1.9vw,10px)] py-[clamp(4px,0.68dvh,8px)] rounded-xl bg-white/88 backdrop-blur-sm border border-[#EAB308]/50 shadow-[0_3px_12px_rgba(74,31,10,0.08),inset_0_1px_0_rgba(255,255,255,0.92)]"
                >
                  <div className="w-[clamp(22px,2.95dvh,28px)] h-[clamp(22px,2.95dvh,28px)] rounded-lg bg-gradient-to-br from-[#FEF3C7] to-[#FDE68A] border border-[#F59E0B]/50 flex items-center justify-center shrink-0 shadow-xs">
                    <Icon
                      className="w-[clamp(11px,1.45dvh,14px)] h-[clamp(11px,1.45dvh,14px)] text-[#B45309]"
                      strokeWidth={2.4}
                      aria-hidden="true"
                    />
                  </div>
                  <h2 className="text-[clamp(8.5px,1.15dvh,10.5px)] font-extrabold tracking-[0.02em] text-[#2B1206] leading-tight text-left">
                    {benefit.title}
                  </h2>
                </div>
              );
            })}
          </div>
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
