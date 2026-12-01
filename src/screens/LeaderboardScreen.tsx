import React, { useMemo, useState } from 'react';
import {
  ALLTIME_LEADERBOARD_OTHERS,
  STITCH_IMAGES,
  WEEKLY_LEADERBOARD_OTHERS,
} from '../data/gameData';
import { useGame } from '../context/GameContext';
import { GameImage } from '../components/GameImage';
import { LeaderboardEntry } from '../types/game';

export const LeaderboardScreen: React.FC = () => {
  const { progress, playSound } = useGame();
  const [mode, setMode] = useState<'weekly' | 'alltime'>('weekly');

  const rankedList = useMemo(() => {
    const others = mode === 'weekly' ? WEEKLY_LEADERBOARD_OTHERS : ALLTIME_LEADERBOARD_OTHERS;
    const playerEntry: LeaderboardEntry = {
      id: 'you',
      name: 'You',
      level: progress.level,
      cash: progress.coins,
      avatarUrl: STITCH_IMAGES.playerAvatar,
      isPlayer: true,
    };
    return [...others, playerEntry].sort((a, b) => b.cash - a.cash);
  }, [mode, progress.level, progress.coins]);

  const first = rankedList[0];
  const second = rankedList[1];
  const third = rankedList[2];
  const restList = rankedList.slice(3);

  const playerRank = rankedList.findIndex((e) => e.isPlayer) + 1;
  const fifthPlace = rankedList[4];
  const spotsFromTop5 = Math.max(0, playerRank - 5);
  const cashNeededForTop5 =
    fifthPlace && playerRank > 5 ? Math.max(10, fifthPlace.cash - progress.coins + 10) : 0;

  return (
    <div className="flex flex-col w-full max-w-4xl mx-auto px-4 pt-3 pb-24 md:pb-10 gap-4">
      {/* Header Row */}
      <div className="flex items-center justify-between pt-1">
        <div>
          <span className="text-xs font-extrabold text-primary uppercase tracking-wider">
            Córdoba League
          </span>
          <h2 className="font-display text-2xl font-bold text-on-surface">Top CFOs</h2>
        </div>
        <div className="flex items-center gap-1.5 bg-secondary-fixed px-3.5 py-1.5 rounded-full shadow-[0_3px_0_0_#f0cf82]">
          <span className="material-symbols-outlined icon-filled text-secondary text-base">
            emoji_events
          </span>
          <span className="text-xs font-extrabold text-on-secondary-fixed">Season 4</span>
        </div>
      </div>

      {/* Weekly / All-Time Toggle */}
      <div className="bg-surface-container-high p-1.5 rounded-2xl flex items-center gap-1.5 shadow-[0_4px_0_0_#e5ddcc]">
        <button
          type="button"
          onClick={() => {
            playSound('click');
            setMode('weekly');
          }}
          className={`flex-1 py-2.5 px-4 rounded-xl text-sm font-extrabold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            mode === 'weekly'
              ? 'bg-primary-container text-on-primary shadow-[0_3px_0_0_#164387]'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span className="material-symbols-outlined icon-filled text-lg">calendar_today</span>
          <span>Weekly</span>
        </button>
        <button
          type="button"
          onClick={() => {
            playSound('click');
            setMode('alltime');
          }}
          className={`flex-1 py-2.5 px-4 rounded-xl text-sm font-extrabold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
            mode === 'alltime'
              ? 'bg-primary-container text-on-primary shadow-[0_3px_0_0_#164387]'
              : 'text-on-surface-variant hover:text-on-surface'
          }`}
        >
          <span className="material-symbols-outlined icon-filled text-lg">military_tech</span>
          <span>All-Time</span>
        </button>
      </div>

      {/* Sunny Photo Backdrop Podium */}
      <div className="relative rounded-3xl overflow-hidden shadow-[0_6px_0_0_#161446] bg-inverse-surface">
        <GameImage
          src={STITCH_IMAGES.cordobaBanner}
          alt="Córdoba League Backdrop"
          className="absolute inset-0 w-full h-full object-cover opacity-25"
          fallbackIcon="emoji_events"
        />
        <div className="relative z-10 p-4 pt-6 pb-0 flex items-end justify-center gap-2">
          {second && (
            <div className="flex flex-col items-center w-1/3">
              <div className="relative mb-2">
                <GameImage
                  src={second.avatarUrl}
                  alt={second.name}
                  className="w-14 h-14 rounded-full object-cover bg-surface-container-lowest shadow-md"
                  fallbackIcon="person"
                  fallbackLabel={second.name.slice(0, 2)}
                />
                <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-surface-container-highest text-on-surface text-xs font-black flex items-center justify-center">
                  2
                </span>
              </div>
              <span className="text-sm font-extrabold text-white truncate w-full text-center">
                {second.name}
              </span>
              <span className="text-xs font-extrabold text-primary-fixed mb-2 tabular-nums">
                €{second.cash.toLocaleString()}
              </span>
              <div className="w-full h-20 bg-primary-container rounded-t-2xl flex flex-col items-center justify-center">
                <span className="text-xs font-extrabold text-white">Lvl {second.level}</span>
              </div>
            </div>
          )}

          {first && (
            <div className="flex flex-col items-center w-1/3">
              <div className="relative mb-2">
                <span className="material-symbols-outlined icon-filled text-2xl text-secondary-container absolute -top-5 left-1/2 -translate-x-1/2 animate-bounce">
                  crown
                </span>
                <GameImage
                  src={first.avatarUrl}
                  alt={first.name}
                  className="w-16 h-16 rounded-full object-cover bg-secondary-fixed shadow-md"
                  fallbackIcon="person"
                  fallbackLabel={first.name.slice(0, 2)}
                />
                <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-secondary-container text-on-secondary-fixed text-xs font-black flex items-center justify-center">
                  1
                </span>
              </div>
              <span className="text-base font-extrabold text-white truncate w-full text-center">
                {first.name}
              </span>
              <span className="text-sm font-extrabold text-secondary-container mb-2 tabular-nums">
                €{first.cash.toLocaleString()}
              </span>
              <div className="w-full h-28 bg-secondary-container rounded-t-2xl flex flex-col items-center justify-center">
                <span className="material-symbols-outlined icon-filled text-on-secondary-fixed text-2xl">
                  emoji_events
                </span>
                <span className="text-xs font-extrabold text-on-secondary-fixed">
                  Lvl {first.level}
                </span>
              </div>
            </div>
          )}

          {third && (
            <div className="flex flex-col items-center w-1/3">
              <div className="relative mb-2">
                <GameImage
                  src={third.avatarUrl}
                  alt={third.name}
                  className="w-14 h-14 rounded-full object-cover bg-surface-container-lowest shadow-md"
                  fallbackIcon="person"
                  fallbackLabel={third.name.slice(0, 2)}
                />
                <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-xs font-black flex items-center justify-center">
                  3
                </span>
              </div>
              <span className="text-sm font-extrabold text-white truncate w-full text-center">
                {third.name}
              </span>
              <span className="text-xs font-extrabold text-tertiary-fixed mb-2 tabular-nums">
                €{third.cash.toLocaleString()}
              </span>
              <div className="w-full h-16 bg-tertiary-container rounded-t-2xl flex flex-col items-center justify-center">
                <span className="text-xs font-extrabold text-white">Lvl {third.level}</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Rank Status */}
      <div className="bg-tertiary-fixed/50 rounded-2xl px-4 py-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="material-symbols-outlined icon-filled text-tertiary text-xl shrink-0">
            trending_up
          </span>
          <span className="text-sm font-semibold text-on-tertiary-fixed">
            {playerRank <= 3
              ? `On the Córdoba Podium (#${playerRank})!`
              : playerRank <= 5
              ? `Top 5 CFO (#${playerRank})!`
              : `${spotsFromTop5} ${spotsFromTop5 === 1 ? 'spot' : 'spots'} from Top 5`}
          </span>
        </div>
        {playerRank > 5 && (
          <span className="text-xs font-extrabold text-tertiary shrink-0 tabular-nums">
            +€{cashNeededForTop5.toLocaleString()} needed
          </span>
        )}
      </div>

      {/* Ranked List */}
      <div className="flex flex-col gap-2">
        {restList.map((entry, idx) => {
          const rankNum = idx + 4;
          if (entry.isPlayer) {
            return (
              <div
                key={entry.id}
                className="bg-primary-container rounded-2xl p-4 flex items-center justify-between shadow-[0_4px_0_0_#164387]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-base font-extrabold text-on-primary w-6 text-center tabular-nums">
                    {rankNum}
                  </span>
                  <GameImage
                    src={entry.avatarUrl}
                    alt="You"
                    className="w-10 h-10 rounded-full object-cover bg-secondary-container"
                    fallbackIcon="person"
                  />
                  <div className="flex flex-col min-w-0">
                    <span className="text-base font-extrabold text-on-primary truncate">
                      You · Córdoba
                    </span>
                    <span className="text-xs font-bold text-white/80">Lvl {entry.level} CFO</span>
                  </div>
                </div>
                <span className="text-base font-black text-on-primary tabular-nums">
                  €{entry.cash.toLocaleString()}
                </span>
              </div>
            );
          }

          return (
            <div
              key={entry.id}
              className="bg-surface-container-lowest rounded-2xl p-4 flex items-center justify-between shadow-[0_4px_0_0_#e5ddcc]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-base font-extrabold text-on-surface-variant w-6 text-center tabular-nums">
                  {rankNum}
                </span>
                <GameImage
                  src={entry.avatarUrl}
                  alt={entry.name}
                  className="w-10 h-10 rounded-full object-cover bg-surface-container"
                  fallbackIcon="person"
                  fallbackLabel={entry.name.slice(0, 2)}
                />
                <div className="flex flex-col min-w-0">
                  <span className="text-sm font-extrabold text-on-surface truncate">
                    {entry.name}
                  </span>
                  <span className="text-xs font-bold text-primary">Lvl {entry.level} CFO</span>
                </div>
              </div>
              <span className="text-sm font-black text-on-surface tabular-nums">
                €{entry.cash.toLocaleString()}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
