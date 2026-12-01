import React, { useEffect, useState } from 'react';
import {
  BADGE_DEFINITIONS,
  DON_EURO_EXPRESSIONS,
  SHOP_ITEMS,
  STITCH_IMAGES,
} from '../data/gameData';
import { ProfileSubView } from '../types/game';
import { useGame } from '../context/GameContext';
import { GameImage } from '../components/GameImage';
import { FormulaSheetContent } from '../components/FormulaModal';

interface ProfileHubScreenProps {
  initialSubView?: ProfileSubView;
}

export const ProfileHubScreen: React.FC<ProfileHubScreenProps> = ({
  initialSubView = 'cast',
}) => {
  const {
    progress,
    totalStars,
    isBossUnlocked,
    buyShopItem,
    restoreHearts,
    navigate,
    goToTab,
    playSound,
    toggleSound,
    toggleFreePracticeMode,
    toggleDemoUnlock,
    fullReset,
  } = useGame();

  const [subView, setSubView] = useState<ProfileSubView>(initialSubView);
  const [selectedExpressionId, setSelectedExpressionId] = useState<string>(
    DON_EURO_EXPRESSIONS[0].id
  );
  const [shopFilter, setShopFilter] = useState<'all' | 'powerups' | 'patio'>('all');
  const [shopToast, setShopToast] = useState<{ msg: string; isError: boolean } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    setSubView(initialSubView);
  }, [initialSubView]);

  const activeExpression =
    DON_EURO_EXPRESSIONS.find((e) => e.id === selectedExpressionId) || DON_EURO_EXPRESSIONS[0];

  const handleBuy = (itemId: string, name: string, price: number) => {
    const res = buyShopItem(itemId, price);
    if (res.ok) {
      playSound('coin');
      setShopToast({ msg: `Bought ${name}!`, isError: false });
    } else {
      playSound('wrong');
      setShopToast({ msg: res.reason || `Need more € for ${name}!`, isError: true });
    }
    window.setTimeout(() => setShopToast(null), 2400);
  };

  const powerupItems = SHOP_ITEMS.filter((i) => i.category === 'powerups');
  const patioItems = SHOP_ITEMS.filter((i) => i.category === 'patio');

  return (
    <div className="flex flex-col w-full max-w-4xl mx-auto px-4 pt-3 pb-24 md:pb-12 gap-5">
      {/* Segmented Sub-View Switcher */}
      <div className="bg-surface-container-high p-1.5 rounded-2xl grid grid-cols-3 gap-1.5 shadow-[0_4px_0_0_#e5ddcc]">
        {(
          [
            { id: 'cast', label: 'Profile & Cast', icon: 'auto_stories' },
            { id: 'shop', label: 'CFO Shop', icon: 'store' },
            { id: 'formulas', label: 'Formulas (27)', icon: 'menu_book' },
          ] as const
        ).map((tab) => {
          const active = subView === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                playSound('click');
                setSubView(tab.id);
              }}
              className={`py-2.5 px-2 rounded-xl text-xs sm:text-sm font-extrabold transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-primary-container text-on-primary shadow-[0_3px_0_0_#164387]'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              <span className={`material-symbols-outlined text-lg ${active ? 'icon-filled' : ''}`}>
                {tab.icon}
              </span>
              <span className="truncate">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* SUBVIEW 1: PROFILE, SETTINGS, BADGES & CAST */}
      {subView === 'cast' && (
        <div className="flex flex-col gap-5">
          {/* Player Profile Hero */}
          <section className="rounded-3xl bg-surface-container-lowest p-5 shadow-[0_5px_0_0_#e5ddcc] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="p-0.5 rounded-full bg-secondary-container shadow-[0_3px_0_0_#b8851b] shrink-0">
                <GameImage
                  src={STITCH_IMAGES.playerAvatar}
                  alt="Player Avatar"
                  className="w-16 h-16 rounded-full object-cover"
                  fallbackIcon="person"
                />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="font-display text-xl font-bold text-on-surface truncate">
                    Córdoba CFO
                  </h2>
                  <span className="bg-primary-fixed text-on-primary-fixed text-xs font-extrabold px-2.5 py-0.5 rounded-full">
                    Lvl {progress.level}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-xs font-extrabold text-on-surface-variant mt-1">
                  <span className="tabular-nums text-tertiary">€{progress.coins.toLocaleString()}</span>
                  <span className="tabular-nums">{progress.xp} XP</span>
                  <span className="tabular-nums">{totalStars}/18 ★</span>
                  <span className="tabular-nums">Loans: {progress.loansTaken}</span>
                  <span className="flex items-center gap-0.5 text-error">
                    <span className="material-symbols-outlined icon-filled text-sm">favorite</span>
                    {progress.hearts}/{progress.maxHearts}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {progress.hearts < progress.maxHearts && (
                <button
                  type="button"
                  onClick={() => {
                    playSound('correct');
                    restoreHearts();
                  }}
                  className="px-3.5 py-2 rounded-xl bg-tertiary-container text-on-tertiary text-xs font-extrabold shadow-[0_3px_0_0_#005229] cursor-pointer"
                >
                  Refill Hearts
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  navigate({ type: 'splash' });
                }}
                className="px-3.5 py-2 rounded-xl bg-surface-container-low text-on-surface text-xs font-extrabold shadow-[0_3px_0_0_#e5ddcc] cursor-pointer"
              >
                Replay Intro
              </button>
            </div>
          </section>

          {/* Compact Settings Grid */}
          <section className="rounded-3xl bg-surface-container-lowest p-5 shadow-[0_5px_0_0_#e5ddcc] flex flex-col gap-3">
            <h3 className="font-display text-lg font-bold text-on-surface flex items-center gap-2">
              <span className="material-symbols-outlined icon-filled text-primary text-xl">
                tune
              </span>
              Settings
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  toggleDemoUnlock();
                }}
                className={`p-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-3 cursor-pointer transition-all ${
                  progress.demoUnlock
                    ? 'bg-tertiary-fixed/50 border-tertiary-container'
                    : 'bg-surface-container-low border-outline-variant/40'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-sm font-extrabold text-on-surface">Demo Unlock</p>
                  <p className="text-xs font-semibold text-on-surface-variant">
                    Open all districts &amp; The Auditor
                  </p>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-black shrink-0 ${
                    progress.demoUnlock
                      ? 'bg-tertiary-container text-on-tertiary'
                      : 'bg-surface-container-high text-on-surface-variant'
                  }`}
                >
                  {progress.demoUnlock ? 'ON' : 'OFF'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  toggleFreePracticeMode();
                }}
                className={`p-3.5 rounded-2xl border-2 text-left flex items-center justify-between gap-3 cursor-pointer transition-all ${
                  progress.freePracticeMode
                    ? 'bg-secondary-fixed/60 border-secondary-container'
                    : 'bg-surface-container-low border-outline-variant/40'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-sm font-extrabold text-on-surface">Free-Practice</p>
                  <p className="text-xs font-semibold text-on-surface-variant">
                    Any topic · 50% XP, no stars
                  </p>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-black shrink-0 ${
                    progress.freePracticeMode
                      ? 'bg-secondary-container text-on-secondary-fixed'
                      : 'bg-surface-container-high text-on-surface-variant'
                  }`}
                >
                  {progress.freePracticeMode ? 'ON' : 'OFF'}
                </span>
              </button>

              <button
                type="button"
                onClick={toggleSound}
                className="p-3.5 rounded-2xl border-2 bg-surface-container-low border-outline-variant/40 text-left flex items-center justify-between gap-3 cursor-pointer"
              >
                <div className="min-w-0">
                  <p className="text-sm font-extrabold text-on-surface">Sound Effects</p>
                  <p className="text-xs font-semibold text-on-surface-variant">Coins &amp; answer chimes</p>
                </div>
                <span
                  className={`px-2.5 py-1 rounded-full text-xs font-black shrink-0 ${
                    progress.soundEnabled
                      ? 'bg-primary-container text-on-primary'
                      : 'bg-surface-container-high text-on-surface-variant'
                  }`}
                >
                  {progress.soundEnabled ? 'ON' : 'MUTED'}
                </span>
              </button>

              <div className="p-3.5 rounded-2xl border-2 bg-error-container/25 border-error/30 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-extrabold text-error">Full Reset</p>
                  <p className="text-xs font-semibold text-on-surface-variant">
                    Clear all &amp; reset to €1,000
                  </p>
                </div>
                {!confirmReset ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="px-3 py-2 rounded-xl bg-error-container text-on-error-container text-xs font-extrabold cursor-pointer shrink-0"
                  >
                    Reset
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        fullReset();
                        setConfirmReset(false);
                        playSound('click');
                      }}
                      className="px-3 py-2 rounded-xl bg-error text-on-error text-xs font-extrabold cursor-pointer"
                    >
                      Confirm
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="px-2 py-2 rounded-xl bg-surface-container text-on-surface text-xs font-bold cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* CFO Badges */}
          <section className="rounded-3xl bg-surface-container-lowest p-5 shadow-[0_5px_0_0_#e5ddcc] flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-on-surface flex items-center gap-2">
                <span className="material-symbols-outlined icon-filled text-secondary text-xl">
                  workspace_premium
                </span>
                CFO Badges
              </h3>
              <span className="text-xs font-extrabold text-primary bg-primary-fixed px-2.5 py-1 rounded-full tabular-nums">
                {progress.earnedBadges.length}/{BADGE_DEFINITIONS.length}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BADGE_DEFINITIONS.map((badge) => {
                const earned = progress.earnedBadges.includes(badge.id);
                const forfeitedLoanFree =
                  badge.id === 'loan_free_survivor' && progress.loansTaken > 0;
                const badgeIconBg =
                  badge.tone === 'gold'
                    ? 'bg-secondary-fixed text-on-secondary-fixed'
                    : badge.tone === 'emerald'
                    ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                    : badge.tone === 'crimson'
                    ? 'bg-error-container text-on-error-container'
                    : 'bg-primary-fixed text-on-primary-fixed';

                return (
                  <div
                    key={badge.id}
                    className={`rounded-2xl p-3 flex items-center gap-3 border ${
                      earned
                        ? 'bg-surface-container-low border-tertiary-container/40'
                        : 'bg-surface-container-low/50 border-outline-variant/30 opacity-65'
                    }`}
                  >
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                        earned ? badgeIconBg : 'bg-surface-container-high text-outline'
                      }`}
                    >
                      <span className="material-symbols-outlined icon-filled text-2xl">
                        {earned ? badge.icon : 'lock'}
                      </span>
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-sm font-extrabold text-on-surface truncate">
                          {badge.name}
                        </span>
                        {earned ? (
                          <span className="text-[10px] font-black text-tertiary uppercase">
                            Earned
                          </span>
                        ) : forfeitedLoanFree ? (
                          <span className="text-[10px] font-black text-error uppercase">
                            Loan Taken
                          </span>
                        ) : null}
                      </div>
                      <p className="text-xs font-semibold text-on-surface-variant truncate">
                        {forfeitedLoanFree
                          ? 'Forfeited after rescue loan'
                          : badge.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Cute Cast Section: Don Euro Expressions + Auditor & Courtyard */}
          <section className="rounded-3xl bg-surface-container-lowest p-5 shadow-[0_5px_0_0_#e5ddcc] flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="font-display text-xl font-bold text-on-surface">Cast of Córdoba</h3>
                <p className="text-xs font-semibold text-on-surface-variant">
                  Tap a mood card to hear from Don Euro
                </p>
              </div>
              <span className="text-xs font-black bg-secondary-fixed text-on-secondary-fixed px-3 py-1 rounded-full">
                Hero Mascot
              </span>
            </div>

            <div className="rounded-2xl bg-secondary-fixed/35 p-3.5 flex items-center gap-3">
              <GameImage
                src={activeExpression.imageUrl}
                alt={activeExpression.label}
                className="w-12 h-12 rounded-full object-cover shrink-0"
                fallbackIcon="sentiment_satisfied"
              />
              <p className="text-sm font-bold text-on-surface">{activeExpression.quote}</p>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
              {DON_EURO_EXPRESSIONS.map((expr) => {
                const isSelected = expr.id === selectedExpressionId;
                return (
                  <button
                    key={expr.id}
                    type="button"
                    onClick={() => {
                      playSound('click');
                      setSelectedExpressionId(expr.id);
                    }}
                    className={`flex flex-col items-center gap-1.5 rounded-2xl p-2 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-primary-fixed text-on-primary-fixed ring-2 ring-primary-container'
                        : 'bg-surface-container-low text-on-surface'
                    }`}
                  >
                    <div className="w-full aspect-square rounded-xl overflow-hidden">
                      <GameImage
                        src={expr.imageUrl}
                        alt={expr.label}
                        className="w-full h-full object-cover"
                        fallbackIcon="sentiment_satisfied"
                      />
                    </div>
                    <span className="text-xs font-extrabold truncate w-full text-center">
                      {expr.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* The Auditor Photo Card */}
            <section className="rounded-3xl bg-surface-container-lowest overflow-hidden shadow-[0_5px_0_0_#e5ddcc] flex flex-col">
              <div className="relative h-48 w-full bg-surface-container">
                <GameImage
                  src={STITCH_IMAGES.auditorFull}
                  alt="The Auditor"
                  className="w-full h-full object-cover"
                  fallbackIcon="gavel"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/90 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-error text-white text-[11px] font-black">
                  Final Boss
                </span>
                <h3 className="font-display text-2xl font-bold text-white absolute bottom-3 left-4">
                  The Auditor
                </h3>
              </div>
              <div className="p-4 flex flex-col gap-3">
                <p className="text-sm font-semibold text-on-surface-variant">
                  15 timed questions · -€150 overdue penalty per wrong answer.
                </p>
                <button
                  type="button"
                  disabled={!isBossUnlocked}
                  onClick={() => {
                    if (!isBossUnlocked) return;
                    playSound('click');
                    navigate({ type: 'boss-fight' });
                  }}
                  className={`w-full py-3 rounded-2xl text-sm font-extrabold transition-all ${
                    isBossUnlocked
                      ? 'bg-error text-on-error shadow-[0_4px_0_0_#93000a] active:translate-y-1 active:shadow-none cursor-pointer'
                      : 'bg-surface-container-high text-outline cursor-not-allowed'
                  }`}
                >
                  {isBossUnlocked ? 'Challenge The Auditor' : 'Locked (Clear All 6 Districts)'}
                </button>
              </div>
            </section>

            {/* Córdoba Patio Gardens Card */}
            <section className="rounded-3xl bg-surface-container-lowest overflow-hidden shadow-[0_5px_0_0_#e5ddcc] flex flex-col">
              <div className="relative h-48 w-full bg-surface-container">
                <GameImage
                  src={STITCH_IMAGES.donaPatioFull}
                  alt="Córdoba Patio Gardens"
                  className="w-full h-full object-cover"
                  fallbackIcon="local_florist"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/90 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-tertiary-container text-on-tertiary text-[11px] font-black">
                  Savings Mentor
                </span>
                <h3 className="font-display text-2xl font-bold text-white absolute bottom-3 left-4">
                  Córdoba Gardens
                </h3>
              </div>
              <div className="p-4 flex flex-col gap-3">
                <p className="text-sm font-semibold text-on-surface-variant">
                  Each cleared topic blooms a new historic courtyard patio!
                </p>
                <button
                  type="button"
                  onClick={() => {
                    playSound('click');
                    goToTab('patios');
                  }}
                  className="w-full py-3 rounded-2xl bg-tertiary-container text-on-tertiary text-sm font-extrabold shadow-[0_4px_0_0_#005229] active:translate-y-1 transition-all cursor-pointer"
                >
                  Visit My Patios
                </button>
              </div>
            </section>
          </div>
        </div>
      )}

      {/* SUBVIEW 2: CFO SHOP & UPGRADES */}
      {subView === 'shop' && (
        <div className="flex flex-col gap-5">
          {/* Sunny Treasury Photo Banner */}
          <section className="relative h-36 sm:h-40 rounded-3xl overflow-hidden shadow-[0_6px_0_0_#e5ddcc] bg-inverse-surface">
            <GameImage
              src={STITCH_IMAGES.shopFountain}
              alt="Córdoba Courtyard Fountain"
              className="w-full h-full object-cover"
              fallbackIcon="store"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/90 via-inverse-surface/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-3">
              <div className="text-white min-w-0">
                <span className="text-[11px] font-black uppercase tracking-wider text-secondary-fixed">
                  {progress.streakDays}-Day Streak
                </span>
                <h2 className="font-display text-2xl font-bold truncate">CFO Shop</h2>
              </div>
              <div className="flex items-center gap-2 bg-surface-container-lowest text-on-surface px-4 py-2 rounded-full shadow-md shrink-0">
                <span className="material-symbols-outlined icon-filled text-secondary text-lg">
                  monetization_on
                </span>
                <span className="text-lg font-black tabular-nums">
                  €{progress.coins.toLocaleString()}
                </span>
              </div>
            </div>
          </section>

          {shopToast && (
            <div
              className={`flex items-center justify-between gap-2 px-4 py-2.5 rounded-2xl shadow-sm ${
                shopToast.isError
                  ? 'bg-error text-on-error'
                  : 'bg-tertiary-container text-on-tertiary'
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="material-symbols-outlined icon-filled text-xl">
                  {shopToast.isError ? 'warning' : 'check_circle'}
                </span>
                <span className="text-sm font-extrabold truncate">{shopToast.msg}</span>
              </div>
            </div>
          )}

          {/* Category Filter Tabs */}
          <div className="grid grid-cols-3 gap-2" role="tablist" aria-label="Shop Categories">
            {(
              [
                { id: 'all', label: 'All' },
                { id: 'powerups', label: 'Power-Ups' },
                { id: 'patio', label: 'Patio Decor' },
              ] as const
            ).map((tab) => {
              const active = shopFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    playSound('click');
                    setShopFilter(tab.id);
                  }}
                  className={`py-2.5 px-2 rounded-2xl text-sm font-extrabold active:translate-y-0.5 transition-all cursor-pointer ${
                    active
                      ? 'bg-primary-container text-on-primary shadow-[0_3px_0_0_#164387]'
                      : 'bg-surface-container-lowest text-on-surface shadow-[0_3px_0_0_#e5ddcc]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {(shopFilter === 'all' || shopFilter === 'powerups') && (
            <section className="flex flex-col gap-3">
              <h3 className="font-display text-lg font-bold text-on-surface flex items-center gap-1.5">
                <span className="material-symbols-outlined icon-filled text-primary-container">
                  bolt
                </span>
                Power-Ups
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {powerupItems.map((item) => {
                  const ownedCount = progress.ownedItems[item.id] || 0;
                  return (
                    <article
                      key={item.id}
                      className="bg-surface-container-lowest rounded-2xl p-4 shadow-[0_4px_0_0_#e5ddcc] flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-12 h-12 shrink-0 rounded-2xl ${item.iconBg} ${item.iconColor} flex items-center justify-center`}
                        >
                          <span className="material-symbols-outlined icon-filled text-2xl">
                            {item.icon}
                          </span>
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <h4 className="text-sm font-extrabold text-on-surface truncate">
                              {item.name}
                            </h4>
                            {ownedCount > 0 && (
                              <span className="px-1.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-[11px] font-black">
                                {ownedCount}x
                              </span>
                            )}
                          </div>
                          <p className="text-xs font-semibold text-on-surface-variant truncate">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleBuy(item.id, item.name, item.price)}
                        className="shrink-0 min-w-[76px] h-11 px-3 rounded-xl bg-secondary-container text-on-secondary-fixed text-sm font-black shadow-[0_3px_0_0_#b8851b] active:translate-y-0.5 transition-all cursor-pointer tabular-nums"
                      >
                        €{item.price}
                      </button>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {(shopFilter === 'all' || shopFilter === 'patio') && (
            <section className="flex flex-col gap-3">
              <h3 className="font-display text-lg font-bold text-on-surface flex items-center gap-1.5">
                <span className="material-symbols-outlined icon-filled text-tertiary-container">
                  potted_plant
                </span>
                Patio Decor
              </h3>

              <div className="grid grid-cols-2 gap-4">
                {patioItems.map((item) => {
                  const ownedCount = progress.ownedItems[item.id] || 0;
                  return (
                    <article
                      key={item.id}
                      className="bg-surface-container-lowest rounded-3xl overflow-hidden shadow-[0_5px_0_0_#e5ddcc] flex flex-col justify-between"
                    >
                      <div>
                        <div className="relative aspect-[4/3] w-full bg-surface-container">
                          <GameImage
                            src={item.imageUrl || STITCH_IMAGES.shopGeranium}
                            alt={item.name}
                            className="w-full h-full object-cover"
                            fallbackIcon={item.icon}
                          />
                          {ownedCount > 0 && (
                            <span className="absolute top-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-tertiary-fixed text-on-tertiary-fixed text-xs font-extrabold shadow-sm">
                              {ownedCount}x
                            </span>
                          )}
                        </div>
                        <div className="p-3.5 flex flex-col gap-0.5">
                          <h4 className="font-display text-base font-bold text-on-surface truncate">
                            {item.name}
                          </h4>
                          <p className="text-xs font-semibold text-on-surface-variant truncate">
                            {item.description}
                          </p>
                        </div>
                      </div>
                      <div className="px-3.5 pb-3.5">
                        <button
                          type="button"
                          onClick={() => handleBuy(item.id, item.name, item.price)}
                          className="w-full h-11 rounded-2xl bg-primary-container text-on-primary text-sm font-extrabold shadow-[0_3px_0_0_#164387] active:translate-y-0.5 transition-all cursor-pointer tabular-nums"
                        >
                          €{item.price}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}
        </div>
      )}

      {/* SUBVIEW 3: FORMULA SHEET */}
      {subView === 'formulas' && <FormulaSheetContent />}
    </div>
  );
};
