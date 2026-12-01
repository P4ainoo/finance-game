import React, { useEffect, useState } from 'react';
import { STITCH_IMAGES } from '../data/gameData';
import { useGame } from '../context/GameContext';
import { GameImage } from '../components/GameImage';

export const ArcadeHubScreen: React.FC = () => {
  const { progress, navigate, playSound } = useGame();
  const [microPrice, setMicroPrice] = useState(30);
  const [secondsLeft, setSecondsLeft] = useState(14 * 3600 + 22 * 60 + 40);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const hours = Math.floor(secondsLeft / 3600);
  const mins = Math.floor((secondsLeft % 3600) / 60);
  const secs = secondsLeft % 60;
  const formattedTimer = `${hours}h ${mins}m ${secs < 10 ? '0' : ''}${secs}s`;

  // Live Paseos del Mirador micro-widget: F = €4,000, v = €10, q = 250 places
  const microMargin = Math.max(1, microPrice - 10);
  const microBreakEven = Math.ceil(4000 / microMargin);
  const microSurplus = microMargin * 250 - 4000;

  const npvUnlocked = progress.level >= 5 || progress.demoUnlock;
  const xpToLevel5 = Math.max(0, 400 - progress.xp);

  return (
    <div className="flex flex-col w-full pb-24 md:pb-10 pt-3">
      <div className="flex flex-col w-full max-w-5xl mx-auto px-4 gap-5">
        {/* Top Sunny Photo Hero + Daily Cash Sprint */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
          <div className="lg:col-span-7 relative h-44 sm:h-48 rounded-3xl overflow-hidden shadow-[0_6px_0_0_#e5ddcc] bg-inverse-surface">
            <GameImage
              src={STITCH_IMAGES.hotelMiradorCourtyard}
              alt="Hotel Mirador sunset terrace"
              className="w-full h-full object-cover"
              fallbackIcon="sports_esports"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/90 via-inverse-surface/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 flex items-end gap-3 text-white">
              <div className="w-14 h-14 rounded-full bg-secondary-fixed p-0.5 shadow-md shrink-0">
                <GameImage
                  src={STITCH_IMAGES.donEuroHero}
                  alt="Don Euro"
                  className="w-full h-full rounded-full object-cover"
                  fallbackIcon="euro"
                />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] font-black uppercase tracking-wider text-secondary-fixed">
                  4 Course Simulators
                </span>
                <h1 className="font-display text-2xl sm:text-3xl font-bold leading-tight truncate">
                  Córdoba Arcade
                </h1>
                <p className="text-xs sm:text-sm font-semibold text-white/90 truncate">
                  Exact course cases first, then randomized drills.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-surface-container-lowest rounded-3xl p-4 sm:p-5 shadow-[0_5px_0_0_#e5ddcc] flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-10 h-10 rounded-2xl bg-secondary-fixed flex items-center justify-center text-on-secondary-fixed shrink-0">
                  <span className="material-symbols-outlined icon-filled text-xl">bolt</span>
                </div>
                <div className="min-w-0">
                  <p className="font-display text-base font-bold text-on-surface truncate">
                    Daily Cash Sprint
                  </p>
                  <p className="text-xs font-extrabold text-error tabular-nums">{formattedTimer}</p>
                </div>
              </div>
              <span className="text-xs font-black text-tertiary bg-tertiary-fixed px-2.5 py-1 rounded-full shrink-0">
                +€ Bonus
              </span>
            </div>
            <p className="text-sm font-semibold text-on-surface-variant">
              Swipe cash vs. profit cards from Topics 1 &amp; 4.
            </p>
            <button
              type="button"
              onClick={() => {
                playSound('click');
                navigate({ type: 'mini-game-1' });
              }}
              className="w-full h-12 bg-secondary-container text-on-secondary-fixed rounded-2xl text-sm font-black flex items-center justify-center gap-2 shadow-[0_4px_0_0_#b8851b] active:translate-y-1 active:shadow-none transition-transform cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">play_arrow</span>
              Play Daily Drill
            </button>
          </div>
        </div>

        {/* 4 Photo-Led Arcade Cabinets */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Cabinet 01: Profit or Cash? */}
          <div className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-[0_6px_0_0_#e5ddcc] flex flex-col">
            <div className="relative h-32 w-full bg-surface-container">
              <GameImage
                src={STITCH_IMAGES.cabinet2Icon}
                alt="Profit or Cash Arena"
                className="w-full h-full object-cover"
                fallbackIcon="balance"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/85 via-inverse-surface/20 to-transparent" />
              <div className="absolute top-3 left-3 bg-surface-container-lowest/95 text-on-surface px-2.5 py-0.5 rounded-full text-[11px] font-black">
                Topic 1 · Card Swiper
              </div>
              <div className="absolute top-3 right-3 bg-secondary-container text-on-secondary-fixed px-2.5 py-0.5 rounded-full text-[11px] font-black tabular-nums">
                Hi: {progress.highScores.miniGame1.toLocaleString()}
              </div>
              <h3 className="font-display text-xl font-bold text-white absolute bottom-3 left-4">
                Profit or Cash?
              </h3>
            </div>

            <div className="p-4 flex flex-col flex-1 justify-between gap-3">
              <p className="text-sm font-semibold text-on-surface-variant">
                Sort deposits, loans &amp; unpaid tours into Profit, Cash, or Both.
              </p>
              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  navigate({ type: 'mini-game-1' });
                }}
                className="w-full h-12 bg-primary-container text-on-primary rounded-2xl text-sm font-extrabold flex items-center justify-center gap-2 shadow-[0_4px_0_0_#164387] active:translate-y-1 active:shadow-none transition-transform cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg">swipe</span>
                Swipe Now
              </button>
            </div>
          </div>

          {/* Cabinet 02: Break-even Slider */}
          <div className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-[0_6px_0_0_#e5ddcc] flex flex-col">
            <div className="relative h-32 w-full bg-surface-container">
              <GameImage
                src={STITCH_IMAGES.cordobaBanner}
                alt="Paseos del Mirador Break-even Slider"
                className="w-full h-full object-cover"
                fallbackIcon="monitoring"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/85 via-inverse-surface/20 to-transparent" />
              <div className="absolute top-3 left-3 bg-surface-container-lowest/95 text-on-surface px-2.5 py-0.5 rounded-full text-[11px] font-black">
                Topic 3 · Paseos del Mirador
              </div>
              <h3 className="font-display text-xl font-bold text-white absolute bottom-3 left-4">
                Break-Even Slider
              </h3>
            </div>

            <div className="p-4 flex flex-col flex-1 justify-between gap-3">
              <div className="bg-surface-container-low rounded-2xl p-3 flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-xs font-extrabold">
                  <span className="text-on-surface-variant">Ticket Price (q=250)</span>
                  <span className="text-primary tabular-nums">€{microPrice}</span>
                </div>
                <input
                  type="range"
                  min={15}
                  max={50}
                  value={microPrice}
                  aria-label="Walk Ticket Price"
                  onChange={(e) => setMicroPrice(Number(e.target.value))}
                  className="w-full accent-primary-container cursor-pointer"
                />
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-on-surface-variant">q₀ = {microBreakEven} places</span>
                  <span className={microSurplus >= 0 ? 'text-tertiary' : 'text-error'}>
                    {microSurplus >= 0
                      ? `+€${microSurplus.toLocaleString()}`
                      : `-€${Math.abs(microSurplus).toLocaleString()}`}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  navigate({ type: 'mini-game-2' });
                }}
                className="w-full h-12 bg-primary-container text-on-primary rounded-2xl text-sm font-extrabold flex items-center justify-center gap-2 shadow-[0_4px_0_0_#164387] active:translate-y-1 active:shadow-none transition-transform cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg">tune</span>
                Launch Slider
              </button>
            </div>
          </div>

          {/* Cabinet 03: Cash Budget Builder */}
          <div className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-[0_6px_0_0_#e5ddcc] flex flex-col">
            <div className="relative h-32 w-full bg-surface-container">
              <GameImage
                src={STITCH_IMAGES.cabinet3Icon}
                alt="Hotel Ribera Clara Cash Budget Builder"
                className="w-full h-full object-cover"
                fallbackIcon="calendar_month"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/85 via-inverse-surface/20 to-transparent" />
              <div className="absolute top-3 left-3 bg-surface-container-lowest/95 text-on-surface px-2.5 py-0.5 rounded-full text-[11px] font-black">
                Topic 4 · Hotel Ribera Clara
              </div>
              <h3 className="font-display text-xl font-bold text-white absolute bottom-3 left-4">
                Cash Budget Builder
              </h3>
            </div>

            <div className="p-4 flex flex-col flex-1 justify-between gap-3">
              <div className="bg-surface-container-low p-3 rounded-2xl flex items-center justify-between gap-1.5">
                {(['FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL'] as const).map((m) => (
                  <div key={m} className="flex flex-col items-center flex-1">
                    <span className="text-[10px] font-extrabold text-on-surface-variant">{m}</span>
                    <div
                      className={`w-full h-2 rounded-full mt-1 ${
                        m === 'MAR' ? 'bg-error' : 'bg-tertiary-container'
                      }`}
                    />
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  navigate({ type: 'mini-game-3' });
                }}
                className="w-full h-12 bg-primary-container text-on-primary rounded-2xl text-sm font-extrabold flex items-center justify-center gap-2 shadow-[0_4px_0_0_#164387] active:translate-y-1 active:shadow-none transition-transform cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg">calendar_view_week</span>
                Build Budget
              </button>
            </div>
          </div>

          {/* Cabinet 04: NPV Boss Rush */}
          <div className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-[0_6px_0_0_#e5ddcc] flex flex-col">
            <div className="relative h-32 w-full bg-surface-container">
              <GameImage
                src={STITCH_IMAGES.cabinet4Icon}
                alt="Patios en Escena NPV Boss Rush"
                className={`w-full h-full object-cover ${npvUnlocked ? '' : 'grayscale opacity-75'}`}
                fallbackIcon="gavel"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/85 via-inverse-surface/20 to-transparent" />
              <div className="absolute top-3 left-3 bg-surface-container-lowest/95 text-on-surface px-2.5 py-0.5 rounded-full text-[11px] font-black">
                Topic 5 · Patios en Escena
              </div>
              <div className="absolute top-3 right-3 bg-error text-white px-2.5 py-0.5 rounded-full text-[11px] font-black">
                {npvUnlocked ? '+80 XP' : `${xpToLevel5} XP left`}
              </div>
              <h3 className="font-display text-xl font-bold text-white absolute bottom-3 left-4">
                NPV Boss Rush
              </h3>
            </div>

            <div className="p-4 flex flex-col flex-1 justify-between gap-3">
              <p className="text-sm font-semibold text-on-surface-variant">
                Discount 4 cash flows at 8% &amp; beat €60,000 outlay.
              </p>

              {npvUnlocked ? (
                <button
                  type="button"
                  onClick={() => {
                    playSound('click');
                    navigate({ type: 'mini-game-4' });
                  }}
                  className="w-full h-12 bg-error text-on-error rounded-2xl text-sm font-extrabold flex items-center justify-center gap-2 shadow-[0_4px_0_0_#93000a] active:translate-y-1 active:shadow-none transition-transform cursor-pointer"
                >
                  <span className="material-symbols-outlined icon-filled text-lg">bolt</span>
                  Challenge Don Inflación
                </button>
              ) : (
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled
                    className="flex-1 h-12 bg-surface-container-high text-outline rounded-2xl text-xs font-extrabold flex items-center justify-center gap-1 cursor-not-allowed"
                  >
                    <span className="material-symbols-outlined text-base">lock</span>
                    Lvl 5 Unlock
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playSound('click');
                      navigate({ type: 'mini-game-4' });
                    }}
                    className="h-12 px-4 bg-primary-fixed text-on-primary-fixed rounded-2xl text-xs font-extrabold flex items-center justify-center gap-1 shadow-[0_3px_0_0_#aec6ff] active:translate-y-1 transition-all cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-base">visibility</span>
                    Preview
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
