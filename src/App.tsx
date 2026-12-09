import React, { useState } from 'react';
import { BellRing, Tag, Zap, PackageCheck, Compass } from 'lucide-react';
import { BrandLogo, CrownIcon } from './components/BrandLogo';
import { WhatsAppIcon } from './components/WhatsAppIcon';

const PRODUCT_IMAGE_URL =
  '/src/assets/images/tg15_tirzepatida_luxury_1796828135083.jpg';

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

  return (
    <div className="min-h-[100dvh] w-full max-w-[100vw] bg-[#001F10] bg-[radial-gradient(ellipse_at_top,_#065229_0%,_#002D18_45%,_#00180C_100%)] flex flex-col items-center justify-center sm:py-[clamp(10px,2dvh,22px)] sm:px-4">
      {/* Main single-screen promotional container (fits 100dvh on mobile without vertical scroll) */}
      <main className="relative w-full min-h-[100dvh] sm:min-h-0 sm:h-[min(95dvh,860px)] max-w-[480px] bg-emerald-luxury sm:rounded-[26px] sm:border sm:border-[#D4A52C]/55 sm:shadow-[0_24px_80px_rgba(0,0,0,0.65),0_0_50px_rgba(212,165,44,0.14)] flex flex-col justify-between overflow-x-clip">
        {/* Top gold specular line */}
        <div className="h-[3px] w-full bg-gold-metallic shrink-0" aria-hidden="true" />

        {/* TOPO & CHAMADA PRINCIPAL */}
        <section className="relative px-[clamp(14px,4vw,24px)] pt-[clamp(6px,1.2dvh,16px)] pb-[clamp(14px,2.2dvh,24px)] text-center flex-1 flex flex-col justify-center">
          {/* Ambient radial glow behind the logo */}
          <div
            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-60 h-32 rounded-full bg-[#D4A52C]/15 blur-2xl"
            aria-hidden="true"
          />

          {/* Logo BA IMPORTADOS + Selo VIP */}
          <header className="relative z-10 flex flex-col items-center">
            <div className="animate-logo-enter">
              <BrandLogo />
            </div>

            {/* Selo verde com coroa dourada: ♛ GRUPO VIP */}
            <div className="animate-seal-enter mt-[clamp(4px,0.8dvh,10px)] inline-flex items-center gap-1.5 px-3.5 py-[clamp(3px,0.45dvh,5px)] rounded-md bg-[#087B37]/45 border border-[#D4A52C] shadow-[0_3px_12px_rgba(0,0,0,0.28)]">
              <CrownIcon className="w-3.5 h-2.5 shrink-0" />
              <span className="font-display text-[clamp(10px,1.3dvh,12px)] font-bold tracking-[0.2em] text-[#F3D98D] whitespace-nowrap leading-none">
                GRUPO VIP
              </span>
            </div>
          </header>

          {/* CHAMADA PRINCIPAL */}
          <div className="animate-headline-enter relative z-10 mt-[clamp(6px,1.1dvh,14px)] flex flex-col items-center">
            <p className="text-[clamp(12.5px,1.8dvh,16px)] font-medium text-[#FFF8E9] tracking-tight leading-tight">
              Tá procurando um
            </p>

            {/* Faixa dourada brilhante com brilho metálico sutil */}
            <div className="relative my-[clamp(4px,0.75dvh,9px)] px-[clamp(18px,5vw,28px)] py-[clamp(4px,0.75dvh,8px)] rounded-lg bg-gold-metallic shadow-[0_8px_22px_rgba(212,165,44,0.36),inset_0_1px_1px_rgba(255,255,255,0.75)] border border-[#FFF4CC]/70 overflow-hidden">
              <span
                className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-gold-sheen"
                aria-hidden="true"
              />
              <h1 className="relative z-10 font-display text-[clamp(1.2rem,3dvh,1.95rem)] font-extrabold tracking-[0.11em] text-[#002915] leading-none whitespace-nowrap">
                GRUPO VIP
              </h1>
            </div>

            <p className="text-[clamp(14px,2.1dvh,20px)] font-bold text-[#FFFFFF] leading-snug text-balance max-w-[360px]">
              com as melhores{' '}
              <span className="text-gold-metallic font-extrabold underline decoration-[#D4A52C]/75 decoration-2 underline-offset-3">
                PROMOÇÕES
              </span>{' '}
              de canetas?
            </p>

            {/* TEXTO DE CONVITE */}
            <p className="mt-[clamp(4px,0.9dvh,12px)] mx-auto max-w-[370px] text-[clamp(11px,1.55dvh,13.5px)] leading-snug text-[#FFF8E9]/92 font-normal text-balance">
              Entre gratuitamente no nosso grupo exclusivo e fique por dentro das
              melhores ofertas, novidades e oportunidades!
            </p>
          </div>
        </section>

        {/* SEÇÃO CENTRAL CLARA: DESTAQUE DE PREÇO, IMAGEM EM DESTAQUE & BENEFÍCIOS */}
        <section className="relative bg-[#FFF8E9] px-[clamp(12px,3.4vw,20px)] pt-[clamp(10px,1.5dvh,16px)] pb-[clamp(8px,1.3dvh,15px)] border-y-2 border-[#D4A52C] shadow-[inset_0_6px_16px_rgba(0,59,32,0.06)] shrink-0">
          {/* DESTAQUE DE PREÇO */}
          <div className="flex justify-center -mt-[clamp(22px,3dvh,30px)] mb-[clamp(6px,0.9dvh,10px)]">
            <div className="inline-flex items-center justify-center px-[clamp(14px,4vw,20px)] py-[clamp(4px,0.6dvh,7px)] rounded-lg bg-[#003B20] border-2 border-[#D4A52C] shadow-[0_6px_16px_rgba(0,38,20,0.3)]">
              <span className="text-[clamp(10px,1.35dvh,12.5px)] font-extrabold tracking-[0.05em] text-[#FFF8E9] tabular-nums whitespace-nowrap leading-none">
                OPÇÕES A PARTIR DE{' '}
                <span className="text-[#F3D98D] text-[clamp(11px,1.55dvh,14px)]">
                  R$ 229,00
                </span>
              </span>
            </div>
          </div>

          {/* IMAGEM MELHORADA EM DESTAQUE (16:9 estúdio esmeralda e dourado) */}
          <div className="relative mx-auto aspect-[16/9] h-[clamp(112px,17.5dvh,170px)] max-w-full rounded-xl border-2 border-[#D4A52C] bg-[#002815] shadow-[0_6px_18px_rgba(0,59,32,0.2)] overflow-hidden mb-[clamp(6px,1dvh,10px)]">
            {!imageError ? (
              <img
                src={PRODUCT_IMAGE_URL}
                alt="T.G. 15 Tirzepatida 15 mg/0,5mL em apresentação luxuosa"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-3 text-center bg-gradient-to-b from-[#086631] to-[#003B20]">
                <PackageCheck className="w-7 h-7 text-[#F3D98D] mb-1" aria-hidden="true" />
                <span className="text-xs font-extrabold text-[#FFF8E9]">
                  T.G. 15 Tirzepatida
                </span>
              </div>
            )}
          </div>

          {/* 4 CARTÕES DE BENEFÍCIOS COMPACTOS (2x2) */}
          <div className="grid grid-cols-2 gap-[clamp(5px,0.8dvh,8px)]">
            {BENEFITS.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={benefit.id}
                  style={{ animationDelay: `${index * 0.55}s` }}
                  className="animate-card-float flex items-center gap-[clamp(6px,1.6vw,9px)] px-[clamp(7px,2vw,10px)] py-[clamp(5px,0.75dvh,8px)] rounded-xl bg-gradient-to-r from-[#FAEBBD] via-[#F3D98D] to-[#EAD07D] border border-[#D4A52C] shadow-[0_2px_8px_rgba(0,59,32,0.08),inset_0_1px_0_rgba(255,255,255,0.65)]"
                >
                  <div className="w-[clamp(22px,3dvh,28px)] h-[clamp(22px,3dvh,28px)] rounded-full bg-[#FFF8E9] border border-[#D4A52C] flex items-center justify-center shrink-0 shadow-sm">
                    <Icon
                      className="w-[clamp(11px,1.5dvh,14px)] h-[clamp(11px,1.5dvh,14px)] text-[#087B37]"
                      strokeWidth={2.4}
                      aria-hidden="true"
                    />
                  </div>
                  <h2 className="text-[clamp(8.5px,1.18dvh,10.5px)] font-extrabold tracking-[0.02em] text-[#003B20] leading-tight text-left">
                    {benefit.title}
                  </h2>
                </div>
              );
            })}
          </div>
        </section>

        {/* CHAMADA FINAL, BOTÕES DE AÇÃO & RODAPÉ */}
        <section className="relative px-[clamp(14px,4vw,24px)] pt-[clamp(7px,1.2dvh,14px)] pb-[clamp(8px,1.4dvh,16px)] text-center flex flex-col items-center justify-center shrink-0">
          {/* CHAMADA FINAL com ícone de sino e brilho discreto */}
          <div className="relative inline-flex items-center justify-center gap-2 px-3.5 py-[clamp(3px,0.55dvh,5px)] rounded-md bg-[#002815]/85 border border-[#D4A52C]/65 mb-[clamp(6px,1dvh,12px)] overflow-hidden shadow-[0_0_16px_rgba(212,165,44,0.18)]">
            <span
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#F3D98D]/25 to-transparent animate-strip-sheen"
              aria-hidden="true"
            />
            <BellRing
              className="relative z-10 w-[clamp(12px,1.65dvh,15px)] h-[clamp(12px,1.65dvh,15px)] text-[#F3D98D] shrink-0"
              strokeWidth={2.2}
              aria-hidden="true"
            />
            <span className="relative z-10 text-[clamp(10px,1.35dvh,12px)] font-extrabold tracking-[0.07em] text-[#FFF8E9] whitespace-nowrap leading-none">
              ENTRE NO GRUPO E NÃO PERCA!
            </span>
          </div>

          {/* BOTÕES DE REDIRECIONAMENTO */}
          <div className="w-full flex flex-col gap-[clamp(6px,1dvh,10px)]">
            {/* BOTÃO 1: REDIRECIONAMENTO PARA O GRUPO VIP */}
            <div className="relative w-full">
              <span
                className="pointer-events-none absolute -inset-1 rounded-2xl bg-[radial-gradient(ellipse_at_center,_rgba(243,217,141,0.45)_0%,_rgba(8,123,55,0.35)_55%,_transparent_75%)] blur-md animate-halo-glow"
                aria-hidden="true"
              />
              <a
                href={WHATSAPP_VIP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="animate-cta-pulse group relative flex items-center justify-center gap-3 w-full px-4 py-[clamp(7px,1.15dvh,12px)] rounded-2xl bg-gradient-to-b from-[#0A9745] via-[#087B37] to-[#004824] border-2 border-[#F3D98D] shadow-[0_10px_28px_rgba(8,123,55,0.52),0_0_24px_rgba(212,165,44,0.36),inset_0_1px_1px_rgba(255,255,255,0.4)] hover:brightness-110 active:scale-[0.98] transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F3D98D] overflow-hidden"
              >
                {/* Sheen / gloss sweep effect */}
                <span
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-cta-shimmer"
                  aria-hidden="true"
                />

                <div className="relative z-10 w-[clamp(30px,4.2dvh,40px)] h-[clamp(30px,4.2dvh,40px)] rounded-full bg-white/15 border border-[#F3D98D]/80 flex items-center justify-center shrink-0 shadow-inner">
                  <CrownIcon className="w-[clamp(18px,2.4dvh,24px)] h-[clamp(13px,1.7dvh,17px)] drop-shadow" />
                </div>

                <div className="relative z-10 flex flex-col items-start text-left">
                  <span className="text-[clamp(14.5px,2.2dvh,20px)] font-extrabold tracking-wide text-white leading-none drop-shadow-sm whitespace-nowrap">
                    ENTRAR NO GRUPO VIP
                  </span>
                  <span className="mt-[clamp(2px,0.35dvh,4px)] text-[clamp(9.5px,1.3dvh,12px)] font-bold tracking-[0.06em] text-[#F3D98D] leading-none whitespace-nowrap">
                    TOQUE AQUI E PARTICIPE GRÁTIS
                  </span>
                </div>
              </a>
            </div>

            {/* BOTÃO 2: CHAME NO WHATSAPP */}
            <a
              href={WHATSAPP_DIRECT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center justify-center gap-2.5 w-full px-4 py-[clamp(7px,1.1dvh,11px)] rounded-xl bg-gradient-to-b from-[#004424] to-[#002815] border border-[#D4A52C] shadow-[0_6px_18px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(243,217,141,0.28)] hover:border-[#F3D98D] hover:brightness-115 active:scale-[0.98] transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F3D98D]"
            >
              <WhatsAppIcon className="w-[clamp(18px,2.4dvh,22px)] h-[clamp(18px,2.4dvh,22px)] text-[#25D366] shrink-0 drop-shadow" />
              <span className="text-[clamp(12.5px,1.8dvh,15px)] font-extrabold tracking-[0.07em] text-[#FFF8E9] leading-none whitespace-nowrap">
                CHAME NO WHATSAPP
              </span>
            </a>
          </div>

          {/* RODAPÉ (com margem lateral segura para o botão flutuante em telas estreitas) */}
          <footer className="mt-[clamp(6px,1dvh,12px)] pt-[clamp(5px,0.75dvh,8px)] border-t border-[#D4A52C]/25 w-full px-14 sm:px-0 flex flex-col items-center gap-0.5">
            <p className="font-display text-[clamp(10px,1.4dvh,12.5px)] font-bold tracking-[0.22em] text-[#F3D98D] leading-tight">
              BA IMPORTADOS
            </p>
            <p className="text-[clamp(8.5px,1.2dvh,11px)] text-[#FFF8E9]/78 font-medium leading-tight">
              Participação gratuita • Grupo exclusivo no WhatsApp
            </p>
          </footer>
        </section>
      </main>

      {/* WHATSAPP FLUTUANTE — Direciona para o WhatsApp direto */}
      <a
        href={WHATSAPP_DIRECT_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chamar no WhatsApp"
        className="animate-whatsapp-float fixed bottom-2.5 right-2.5 sm:bottom-6 sm:right-6 z-50 w-13 h-13 sm:w-16 sm:h-16 rounded-full flex items-center justify-center bg-gradient-to-b from-[#0DB254] via-[#087B37] to-[#004A24] border-2 border-[#F3D98D] shadow-[0_8px_24px_rgba(0,0,0,0.5),0_0_24px_rgba(243,217,141,0.55),0_0_38px_rgba(8,123,55,0.6)] hover:brightness-110 active:scale-95 transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F3D98D]"
      >
        {/* Halo luminoso suave ao redor do botão */}
        <span
          className="pointer-events-none absolute -inset-2 rounded-full bg-[radial-gradient(circle,_rgba(243,217,141,0.45)_0%,_rgba(10,163,75,0.35)_55%,_transparent_75%)] blur-sm animate-halo-glow"
          aria-hidden="true"
        />
        {/* Pulsação discreta */}
        <span
          className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#F3D98D] animate-whatsapp-pulse"
          aria-hidden="true"
        />
        <WhatsAppIcon className="relative z-10 w-8 h-8 sm:w-9 sm:h-9 text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]" />
      </a>
    </div>
  );
}
