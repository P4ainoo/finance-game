import React from 'react';
import { STITCH_IMAGES } from '../data/gameData';
import { formulas } from '../data/questions';
import { MainTab, ProfileSubView } from '../types/game';
import { useGame } from '../context/GameContext';
import { GameImage } from './GameImage';

const NAV_ITEMS: { id: MainTab; label: string; icon: string; desc: string }[] = [
  { id: 'map', label: 'Campaign Map', icon: 'explore', desc: '6 Córdoba Districts' },
  { id: 'mini-games', label: 'Arcade Games', icon: 'sports_esports', desc: '4 Finance Drills' },
  { id: 'patios', label: 'My Patios', icon: 'potted_plant', desc: 'Courtyard Blooms' },
  { id: 'leaderboard', label: 'Top CFOs', icon: 'emoji_events', desc: 'Córdoba League' },
  { id: 'profile', label: 'Profile & Cast', icon: 'verified_user', desc: 'Cast, Badges & Shop' },
];

export const DesktopSidebar: React.FC<{
  activeTab?: MainTab;
  activeProfileSub?: ProfileSubView;
}> = ({ activeTab, activeProfileSub }) => {
  const {
    progress,
    totalStars,
    isBossUnlocked,
    goToTab,
    navigate,
    setFormulaModalOpen,
    playSound,
  } = useGame();

  const xpIntoLevel = progress.xp % 100;
  const xpPct = Math.round((xpIntoLevel / 100) * 100);

  return (
    <aside className="hidden md:flex flex-col w-68 shrink-0 bg-surface-container-lowest border-r border-surface-container-highest p-4 gap-4 sticky top-0 h-screen overflow-y-auto no-scrollbar">
      {/* Brand Header */}
      <button
        type="button"
        onClick={() => {
          playSound('click');
          goToTab('map');
        }}
        className="flex items-center gap-3 p-2 rounded-xl hover:bg-surface-container-low transition-colors text-left cursor-pointer"
      >
        <GameImage
          src={STITCH_IMAGES.appLogo}
          alt="Cash Kingdom Córdoba"
          className="w-10 h-10 rounded-xl object-contain shrink-0"
          fallbackIcon="castle"
        />
        <div className="min-w-0">
          <div className="text-base font-black text-on-surface tracking-tight truncate">
            Cash Kingdom
          </div>
          <div className="text-xs font-extrabold text-primary-container tracking-wider uppercase">
            Córdoba CFO
          </div>
        </div>
      </button>

      {/* Player Status Summary Card */}
      <div className="rounded-2xl bg-inverse-surface text-inverse-on-surface p-3.5 shadow-[0_4px_0_0_#161446] flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold uppercase tracking-wider text-secondary-fixed">
            Level {progress.level} CFO
          </span>
          <span className="text-xs font-extrabold text-tertiary-fixed-dim tabular-nums">
            {totalStars} / 18 ★
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined icon-filled text-secondary-container text-xl">
              monetization_on
            </span>
            <span className="text-xl font-black tabular-nums">
              €{progress.coins.toLocaleString()}
            </span>
          </div>
          <div className="flex items-center gap-0.5">
            {Array.from({ length: progress.maxHearts }).map((_, idx) => (
              <span
                key={idx}
                className={`material-symbols-outlined icon-filled text-base ${
                  idx < progress.hearts ? 'text-error' : 'text-on-surface-variant/40'
                }`}
              >
                favorite
              </span>
            ))}
          </div>
        </div>

        <div>
          <div className="flex justify-between text-[11px] font-bold text-primary-fixed mb-1">
            <span>XP Progress</span>
            <span className="tabular-nums">{progress.xp} XP</span>
          </div>
          <div className="w-full h-2 rounded-full bg-on-surface/40 overflow-hidden">
            <div
              className="h-full bg-secondary-container rounded-full transition-all duration-300"
              style={{ width: `${Math.max(8, xpPct)}%` }}
            />
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="flex flex-col gap-1.5" aria-label="Desktop Navigation">
        {NAV_ITEMS.map((item) => {
          const active =
            activeTab === item.id && !(item.id === 'profile' && activeProfileSub === 'shop');
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                playSound('click');
                goToTab(item.id, item.id === 'profile' ? 'cast' : undefined);
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all cursor-pointer ${
                active
                  ? 'bg-primary-container text-on-primary shadow-[0_4px_0_0_#164387]'
                  : 'text-on-surface hover:bg-surface-container-low'
              }`}
            >
              <span className={`material-symbols-outlined text-xl ${active ? 'icon-filled' : ''}`}>
                {item.icon}
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-extrabold truncate">{item.label}</div>
                <div
                  className={`text-[11px] font-semibold truncate ${
                    active ? 'text-on-primary-container' : 'text-on-surface-variant'
                  }`}
                >
                  {item.desc}
                </div>
              </div>
            </button>
          );
        })}
      </nav>

      {/* Quick Actions */}
      <div className="pt-2 border-t border-surface-container-highest flex flex-col gap-2">
        <span className="px-2 text-[11px] font-extrabold uppercase tracking-wider text-on-surface-variant">
          Quick Tools
        </span>

        <button
          type="button"
          onClick={() => {
            playSound('click');
            goToTab('profile', 'shop');
          }}
          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-extrabold transition-all cursor-pointer ${
            activeTab === 'profile' && activeProfileSub === 'shop'
              ? 'bg-secondary-container text-on-secondary-fixed shadow-[0_3px_0_0_#b8851b]'
              : 'bg-surface-container-low text-on-surface hover:bg-surface-container'
          }`}
        >
          <span className="flex items-center gap-2">
            <span className="material-symbols-outlined icon-filled text-lg text-secondary">
              store
            </span>
            CFO Shop
          </span>
          <span className="text-xs font-black text-primary">Upgrades</span>
        </button>

        <button
          type="button"
          onClick={() => {
            playSound('click');
            setFormulaModalOpen(true);
          }}
          className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl bg-surface-container-low hover:bg-surface-container text-on-surface text-sm font-extrabold transition-all cursor-pointer"
        >
          <span className="flex items-center gap-2">
            <span className="material-symbols-outlined icon-filled text-lg text-primary">
              menu_book
            </span>
            Formula Sheet
          </span>
          <span className="text-xs font-bold text-on-surface-variant">
            {formulas.length} Cards
          </span>
        </button>

        <button
          type="button"
          disabled={!isBossUnlocked}
          onClick={() => {
            if (!isBossUnlocked) return;
            playSound('click');
            navigate({ type: 'boss-fight' });
          }}
          className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-extrabold transition-all ${
            isBossUnlocked
              ? 'bg-error-container/70 hover:bg-error-container text-on-error-container cursor-pointer'
              : 'bg-surface-container-high text-outline cursor-not-allowed opacity-80'
          }`}
        >
          <span className="flex items-center gap-2">
            <span
              className={`material-symbols-outlined icon-filled text-lg ${
                isBossUnlocked ? 'text-error' : 'text-outline'
              }`}
            >
              {isBossUnlocked ? 'gavel' : 'lock'}
            </span>
            The Auditor Boss
          </span>
          <span className="text-xs font-black">{isBossUnlocked ? 'Battle' : '6/6 ★'}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            playSound('click');
            navigate({ type: 'splash' });
          }}
          className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-bold text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low transition-colors cursor-pointer"
        >
          <span className="material-symbols-outlined text-base">help_outline</span>
          Onboarding Tour
        </button>
      </div>
    </aside>
  );
};
