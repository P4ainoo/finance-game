import React from 'react';
import { STITCH_IMAGES } from '../data/gameData';
import { useGame } from '../context/GameContext';
import { GameImage } from './GameImage';

interface TopHudProps {
  mode: 'tab' | 'stack';
  stackTitle?: string;
}

export const TopHud: React.FC<TopHudProps> = ({ mode, stackTitle = 'Game Challenge Session' }) => {
  const { progress, goBack, goToTab, setFormulaModalOpen, playSound, toggleSound } = useGame();

  const cashProgressPct = Math.min(100, Math.max(15, Math.round((progress.coins / 6000) * 100)));

  if (mode === 'stack') {
    return (
      <header className="sticky top-0 w-full z-40 bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(43,42,92,0.06)]">
        <div className="h-16 px-4 flex items-center justify-between max-w-5xl mx-auto">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              aria-label="Go Back"
              onClick={() => {
                playSound('click');
                goBack();
              }}
              className="w-11 h-11 flex items-center justify-center rounded-xl bg-surface-container-lowest text-on-surface shadow-[0_3px_0_0_#d9d6ff] active:translate-y-1 active:shadow-none transition-all shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-xl">arrow_back_ios_new</span>
            </button>
            <div className="flex items-center gap-1.5 min-w-0">
              <GameImage
                src={STITCH_IMAGES.appLogo}
                alt="CASH KINGDOM Córdoba"
                className="h-8 w-8 rounded-lg object-contain shrink-0"
                fallbackIcon="castle"
              />
              <h1 className="text-lg font-extrabold text-on-surface tracking-tight truncate">
                {stackTitle}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              aria-label="Open Formula Cheat Sheet"
              onClick={() => {
                playSound('click');
                setFormulaModalOpen(true);
              }}
              className="w-10 h-10 rounded-xl bg-surface-container-lowest text-primary flex items-center justify-center shadow-[0_3px_0_0_#d9d6ff] active:translate-y-1 active:shadow-none transition-all cursor-pointer"
              title="Formula Cheat Sheet"
            >
              <span className="material-symbols-outlined text-xl">menu_book</span>
            </button>

            <button
              type="button"
              aria-label="Toggle Sound"
              onClick={toggleSound}
              className="w-10 h-10 rounded-xl bg-surface-container-lowest text-on-surface-variant flex items-center justify-center shadow-[0_3px_0_0_#d9d6ff] active:translate-y-1 active:shadow-none transition-all cursor-pointer"
              title={progress.soundEnabled ? 'Mute sound' : 'Enable sound'}
            >
              <span className="material-symbols-outlined text-xl">
                {progress.soundEnabled ? 'volume_up' : 'volume_off'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                playSound('click');
                goToTab('profile', 'cast');
              }}
              className="p-0.5 rounded-full bg-surface-container-lowest shadow-[0_3px_0_0_#d9d6ff] cursor-pointer"
              aria-label="Open Profile"
            >
              <GameImage
                src={STITCH_IMAGES.playerAvatar}
                alt="Profile"
                className="w-8 h-8 rounded-full object-cover"
                fallbackIcon="person"
              />
            </button>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 w-full z-40 bg-surface/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(43,42,92,0.06)]">
      <div className="h-20 px-4 flex items-center justify-between gap-2 max-w-6xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="md:hidden">
            <GameImage
              src={STITCH_IMAGES.appLogo}
              alt="CASH KINGDOM Córdoba"
              className="h-8 w-8 rounded-lg object-contain"
              fallbackIcon="castle"
            />
          </div>
          <button
            type="button"
            onClick={() => {
              playSound('click');
              goToTab('profile', 'shop');
            }}
            className="flex flex-col bg-surface-container-lowest px-3 py-1 rounded-xl shadow-[0_3px_0_0_#d9d6ff] active:translate-y-0.5 transition-transform cursor-pointer"
            title="Open CFO Shop"
          >
            <div className="flex items-center gap-1">
              <span className="material-symbols-outlined icon-filled text-secondary-container text-base">
                monetization_on
              </span>
              <span className="text-sm text-on-surface font-black tracking-tight tabular-nums whitespace-nowrap">
                €{progress.coins.toLocaleString()}
              </span>
            </div>
            <div className="w-full h-1.5 bg-surface-container-highest rounded-full overflow-hidden mt-0.5">
              <div
                className="h-full bg-tertiary-container rounded-full shadow-[0_0_4px_#71dc92] transition-all duration-300"
                style={{ width: `${cashProgressPct}%` }}
              />
            </div>
          </button>
        </div>

        <div className="flex flex-col items-center justify-center gap-0.5">
          <div className="flex items-center gap-1 bg-surface-container-high px-2.5 py-0.5 rounded-full shadow-[0_2px_0_0_#d9d6ff]">
            <span className="material-symbols-outlined icon-filled text-error text-sm">
              local_fire_department
            </span>
            <span className="text-xs font-extrabold text-on-surface whitespace-nowrap">
              {progress.streakDays} Days
            </span>
          </div>
          <span className="text-[11px] font-extrabold text-primary-container tracking-wider uppercase whitespace-nowrap">
            Lvl {progress.level} CFO
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              playSound('click');
              setFormulaModalOpen(true);
            }}
            aria-label="Formulas"
            className="hidden sm:flex items-center gap-1 bg-surface-container-lowest px-2.5 py-1.5 rounded-xl text-primary text-xs font-extrabold shadow-[0_3px_0_0_#d9d6ff] active:translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-base">menu_book</span>
            <span>Formulas</span>
          </button>

          <button
            type="button"
            onClick={toggleSound}
            aria-label="Toggle Sound"
            className="w-9 h-9 rounded-xl bg-surface-container-lowest text-on-surface-variant flex items-center justify-center shadow-[0_3px_0_0_#d9d6ff] active:translate-y-0.5 transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-lg">
              {progress.soundEnabled ? 'volume_up' : 'volume_off'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              playSound('click');
              goToTab('profile', 'cast');
            }}
            aria-label="Profile"
            className="relative flex items-center justify-center cursor-pointer"
          >
            <div className="p-0.5 rounded-full bg-surface-container-lowest shadow-[0_3px_0_0_#d9d6ff]">
              <GameImage
                src={STITCH_IMAGES.playerAvatar}
                alt="Profile"
                className="w-8 h-8 rounded-full object-cover"
                fallbackIcon="person"
              />
            </div>
            <span className="absolute -bottom-1 -right-1 bg-secondary-container text-on-secondary-fixed text-[10px] font-black px-1.5 rounded-full shadow-[0_1px_0_0_#b8851b]">
              {progress.level}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
