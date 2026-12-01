import React, { useRef, useState } from 'react';
import { STITCH_IMAGES } from '../data/gameData';
import { useGame } from '../context/GameContext';
import { GameImage } from '../components/GameImage';

const ONBOARDING_SLIDES = [
  {
    step: '01 · LIQUIDITY',
    icon: 'favorite',
    image: STITCH_IMAGES.onboardingHealthPot,
    alt: 'Sunny La Judería alleyway in Córdoba with blue flower pots',
    title: '1. Cash = Health',
    description: 'Profit on paper cannot pay overdue bills. Protect your euros.',
  },
  {
    step: '02 · PATIOS',
    icon: 'local_florist',
    image: STITCH_IMAGES.onboardingPatio,
    alt: 'Sunlit Córdoba courtyard with orange trees and mosaic tiles',
    title: '2. Bloom Patios',
    description: 'Clear Topics 1–6 to unlock iconic Córdoba courtyards.',
  },
  {
    step: '03 · BOSS AUDIT',
    icon: 'gavel',
    image: STITCH_IMAGES.onboardingAuditor,
    alt: 'The Auditor holding a golden ledger and red stamp',
    title: '3. Beat The Auditor',
    description: 'Survive 15 timed questions across all 6 topics.',
  },
];

export const SplashScreen: React.FC = () => {
  const { goToTab, playSound } = useGame();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el || el.clientWidth === 0) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    setActiveSlide(Math.min(ONBOARDING_SLIDES.length - 1, Math.max(0, idx)));
  };

  const scrollToSlide = (idx: number) => {
    playSound('click');
    setActiveSlide(idx);
    if (trackRef.current) {
      trackRef.current.scrollTo({
        left: idx * trackRef.current.clientWidth,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      {/* Compact Header */}
      <header className="sticky top-0 w-full z-40 bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(30,33,68,0.06)]">
        <div className="h-16 px-4 flex items-center justify-between max-w-5xl mx-auto">
          <div className="flex items-center gap-2.5">
            <GameImage
              src={STITCH_IMAGES.appLogo}
              alt="CASH KINGDOM Córdoba"
              className="h-9 w-9 rounded-full object-cover ring-2 ring-secondary-container"
              fallbackIcon="castle"
            />
            <span className="font-display text-lg font-bold text-on-surface tracking-tight">
              Cash Kingdom: Córdoba
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              playSound('click');
              goToTab('map');
            }}
            className="px-4 py-1.5 rounded-xl bg-surface-container-lowest text-primary text-sm font-extrabold shadow-[0_3px_0_0_#d9d6ff] active:translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
          >
            Skip Intro
          </button>
        </div>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-5 lg:py-8 flex flex-col gap-6">
        {/* Sunny Córdoba Photo Hero + Cute Don Euro */}
        <section className="relative rounded-3xl overflow-hidden shadow-[0_8px_0_0_#e5ddcc] bg-inverse-surface">
          <div className="relative h-64 sm:h-72 lg:h-80 w-full">
            <GameImage
              src={STITCH_IMAGES.cordobaBanner}
              alt="Sunlit Córdoba courtyard filled with flowers and arches"
              className="w-full h-full object-cover"
              fallbackIcon="castle"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/90 via-inverse-surface/35 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="flex items-end gap-4">
                <div className="relative shrink-0">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-secondary-fixed p-1 shadow-[0_5px_0_0_#b8851b]">
                    <GameImage
                      src={STITCH_IMAGES.donEuroHero}
                      alt="Don Euro mascot"
                      className="w-full h-full rounded-full object-cover"
                      fallbackIcon="euro"
                    />
                  </div>
                  <span className="absolute -top-2 -right-2 bg-secondary-container text-on-secondary-fixed text-[11px] font-black px-2.5 py-0.5 rounded-full shadow-sm whitespace-nowrap">
                    ¡Hola!
                  </span>
                </div>

                <div className="text-inverse-on-surface">
                  <span className="text-[11px] font-black uppercase tracking-widest text-secondary-fixed">
                    CASH KINGDOM · CÓRDOBA
                  </span>
                  <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight text-white">
                    Keep your cash alive.
                  </h1>
                  <p className="text-sm font-semibold text-white/90 mt-0.5">
                    Master tourism finance across sunny Córdoba patios.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  playSound('victory');
                  goToTab('map');
                }}
                className="min-h-[52px] px-7 rounded-2xl bg-secondary-container text-on-secondary-fixed text-base font-black flex items-center justify-center gap-2 shadow-[0_4px_0_0_#9b6b00] active:translate-y-1 active:shadow-none transition-all cursor-pointer shrink-0 whitespace-nowrap"
              >
                <span>Start as CFO</span>
                <span className="material-symbols-outlined text-xl">arrow_forward</span>
              </button>
            </div>
          </div>
        </section>

        {/* Photo-Led 3-Card Deck (Carousel on Mobile, Clean 3-Column Photo Grid on Desktop) */}
        <section className="flex flex-col gap-3">
          {/* Mobile Swipe Track */}
          <div className="md:hidden flex flex-col gap-3">
            <div
              ref={trackRef}
              onScroll={handleScroll}
              className="flex overflow-x-auto snap-x snap-mandatory gap-4 scroll-smooth pb-1 no-scrollbar w-full"
            >
              {ONBOARDING_SLIDES.map((slide, idx) => (
                <div
                  key={idx}
                  className="snap-center shrink-0 w-full bg-surface-container-lowest rounded-3xl overflow-hidden shadow-[0_5px_0_0_#e5ddcc] flex flex-col"
                >
                  <div className="relative h-48 w-full bg-surface-container">
                    <GameImage
                      src={slide.image}
                      alt={slide.alt}
                      className="w-full h-full object-cover"
                      fallbackIcon={slide.icon}
                    />
                    <span className="absolute top-3 left-3 bg-surface-container-lowest/95 text-on-surface text-[11px] font-black px-3 py-1 rounded-full shadow-sm">
                      {slide.step}
                    </span>
                  </div>
                  <div className="p-4 flex flex-col gap-1">
                    <h2 className="font-display text-xl font-bold text-on-surface">{slide.title}</h2>
                    <p className="text-sm font-semibold text-on-surface-variant">{slide.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-center gap-2">
              {ONBOARDING_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Step ${idx + 1}`}
                  onClick={() => scrollToSlide(idx)}
                  className={`h-2.5 rounded-full transition-all cursor-pointer ${
                    activeSlide === idx ? 'w-7 bg-primary-container' : 'w-2.5 bg-surface-dim'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Desktop 3-Column Photo Cards */}
          <div className="hidden md:grid grid-cols-3 gap-5">
            {ONBOARDING_SLIDES.map((slide, idx) => (
              <div
                key={idx}
                className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-[0_5px_0_0_#e5ddcc] flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full bg-surface-container overflow-hidden">
                  <GameImage
                    src={slide.image}
                    alt={slide.alt}
                    className="w-full h-full object-cover"
                    fallbackIcon={slide.icon}
                  />
                  <span className="absolute top-3 left-3 bg-surface-container-lowest/95 text-on-surface text-[11px] font-black px-2.5 py-0.5 rounded-full shadow-sm">
                    {slide.step}
                  </span>
                </div>
                <div className="p-4 flex flex-col gap-1">
                  <h2 className="font-display text-lg font-bold text-on-surface">{slide.title}</h2>
                  <p className="text-sm font-semibold text-on-surface-variant leading-snug">
                    {slide.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
