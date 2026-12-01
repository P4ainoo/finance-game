import React from 'react';
import { MainTab } from '../types/game';
import { useGame } from '../context/GameContext';

const TABS: { id: MainTab; label: string; icon: string }[] = [
  { id: 'map', label: 'Map', icon: 'explore' },
  { id: 'mini-games', label: 'Games', icon: 'sports_esports' },
  { id: 'patios', label: 'Patios', icon: 'potted_plant' },
  { id: 'leaderboard', label: 'Ranking', icon: 'emoji_events' },
  { id: 'profile', label: 'Profile', icon: 'verified_user' },
];

export const BottomNav: React.FC<{ activeTab: MainTab }> = ({ activeTab }) => {
  const { goToTab, playSound } = useGame();

  return (
    <nav
      aria-label="Main Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-surface/95 backdrop-blur-xl shadow-[0_-2px_12px_rgba(43,42,92,0.06)] border-t border-surface-container-highest/60"
    >
      <div className="flex justify-around items-center h-20 px-2 max-w-[480px] mx-auto">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              aria-current={isActive ? 'page' : undefined}
              onClick={() => {
                playSound('click');
                goToTab(tab.id);
              }}
              className={`flex flex-col items-center justify-center gap-1 min-w-[56px] h-14 px-2.5 rounded-xl transition-all active:translate-y-1 cursor-pointer ${
                isActive
                  ? 'text-on-primary bg-primary-container shadow-[0_4px_0_0_#164387]'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span className={`material-symbols-outlined text-2xl ${isActive ? 'icon-filled' : ''}`}>
                {tab.icon}
              </span>
              <span className="text-[11px] font-extrabold whitespace-nowrap">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
