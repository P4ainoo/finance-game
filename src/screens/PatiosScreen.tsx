import React, { useState } from 'react';
import { PATIO_DISTRICTS, STITCH_IMAGES } from '../data/gameData';
import { useGame } from '../context/GameContext';
import { GameImage } from '../components/GameImage';

export const PatiosScreen: React.FC = () => {
  const { progress, upgradePatio, goToTab, playSound } = useGame();
  const [selectedId, setSelectedId] = useState<string>('juderia');
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const isDistrictBloomUnlocked = (patioId: string, nodeId: string) =>
    Boolean(progress.unlockedPatios[patioId]) ||
    (progress.completedNodes[nodeId]?.stars ?? 0) >= 1 ||
    progress.demoUnlock;

  const unlockedCount = PATIO_DISTRICTS.filter((d) =>
    isDistrictBloomUnlocked(d.id, d.nodeId)
  ).length;

  const selectedDistrict =
    PATIO_DISTRICTS.find((d) => d.id === selectedId) || PATIO_DISTRICTS[0];
  const isSelectedUnlocked = isDistrictBloomUnlocked(
    selectedDistrict.id,
    selectedDistrict.nodeId
  );
  const selectedBloom =
    progress.unlockedPatios[selectedDistrict.id] || (isSelectedUnlocked ? 1 : 0);
  const selectedStars =
    progress.completedNodes[selectedDistrict.nodeId]?.stars ?? (progress.demoUnlock ? 1 : 0);
  const upgradeCost = 250;

  const showNotice = (msg: string) => {
    setStatusNotice(msg);
    window.setTimeout(() => setStatusNotice(null), 2600);
  };

  const handleInspectorAction = () => {
    if (isSelectedUnlocked) {
      if (progress.coins >= upgradeCost) {
        const ok = upgradePatio(selectedDistrict.id, upgradeCost);
        if (ok) {
          playSound('coin');
          showNotice(
            `Watered ${selectedDistrict.name} to Bloom Lvl ${selectedBloom + 1}! (+40 XP)`
          );
        }
      } else {
        playSound('click');
        showNotice(`Need €${upgradeCost - progress.coins} more to water this patio!`);
      }
      return;
    }

    playSound('click');
    goToTab('map');
  };

  return (
    <div className="flex flex-col w-full max-w-5xl mx-auto px-4 pt-3 pb-24 md:pb-10 gap-5">
      {/* Photo Hero Summary */}
      <div className="relative h-36 sm:h-40 rounded-3xl overflow-hidden shadow-[0_6px_0_0_#e5ddcc] bg-inverse-surface">
        <GameImage
          src={STITCH_IMAGES.cordobaBanner}
          alt="Córdoba patios garden"
          className="w-full h-full object-cover"
          fallbackIcon="potted_plant"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/90 via-inverse-surface/35 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 flex items-end justify-between gap-3">
          <div className="text-white min-w-0">
            <span className="text-[11px] font-black uppercase tracking-wider text-secondary-fixed">
              Córdoba Courtyards
            </span>
            <h2 className="font-display text-2xl font-bold leading-tight truncate">
              My Patios Collection
            </h2>
          </div>
          <div className="bg-surface-container-lowest/95 px-3.5 py-2 rounded-2xl shadow-sm flex flex-col items-end shrink-0">
            <span className="text-sm font-black text-tertiary tabular-nums">
              {unlockedCount} / {PATIO_DISTRICTS.length} Blooming
            </span>
            <div className="w-20 h-2 bg-surface-container-highest rounded-full overflow-hidden mt-1">
              <div
                className="h-full bg-tertiary-container rounded-full transition-all duration-300"
                style={{ width: `${Math.round((unlockedCount / PATIO_DISTRICTS.length) * 100)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Photo-First Patios Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {PATIO_DISTRICTS.map((district) => {
          const unlocked = isDistrictBloomUnlocked(district.id, district.nodeId);
          const bloomLevel = progress.unlockedPatios[district.id] || (unlocked ? 1 : 0);
          const districtStars =
            progress.completedNodes[district.nodeId]?.stars ?? (progress.demoUnlock ? 1 : 0);
          const isSelected = selectedId === district.id;
          const bonusIncome =
            district.weeklyIncome +
            Math.max(0, (bloomLevel || district.bloomLevel) - district.bloomLevel) * 25;

          return (
            <button
              key={district.id}
              type="button"
              onClick={() => {
                playSound('click');
                setSelectedId(district.id);
              }}
              className={`text-left rounded-3xl overflow-hidden active:translate-y-1 transition-all flex flex-col w-full cursor-pointer ${
                unlocked
                  ? `bg-surface-container-lowest shadow-[0_5px_0_0_#e5ddcc] ${
                      isSelected ? 'ring-3 ring-primary-container' : ''
                    }`
                  : `bg-surface-container-high shadow-[0_5px_0_0_#c2c6d4] ${
                      isSelected ? 'ring-3 ring-primary-container' : ''
                    }`
              }`}
            >
              <div className="relative aspect-[4/3] w-full bg-surface-container overflow-hidden">
                <GameImage
                  src={district.imageUrl}
                  alt={district.name}
                  className={`w-full h-full object-cover ${
                    unlocked ? '' : 'opacity-40 grayscale'
                  }`}
                  fallbackIcon="potted_plant"
                />

                {unlocked ? (
                  <div className="absolute top-2.5 right-2.5 bg-tertiary-container text-on-tertiary px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-sm">
                    <span className="material-symbols-outlined icon-filled text-xs">
                      local_florist
                    </span>
                    <span className="text-xs font-black">Lvl {bloomLevel}</span>
                  </div>
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-inverse-surface/25">
                    <div className="w-12 h-12 rounded-full bg-surface-container-lowest/95 text-on-surface flex items-center justify-center shadow-md">
                      <span className="material-symbols-outlined icon-filled text-2xl">lock</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-3.5 flex flex-col gap-1">
                <span className="font-display text-base font-bold text-on-surface truncate">
                  {district.name}
                </span>

                {unlocked ? (
                  <div className="flex items-center justify-between text-xs font-extrabold">
                    <span className="text-tertiary tabular-nums">+€{bonusIncome}/wk</span>
                    <span className="text-secondary flex items-center gap-0.5 tabular-nums">
                      <span className="material-symbols-outlined icon-filled text-xs">star</span>
                      {districtStars}/3
                    </span>
                  </div>
                ) : (
                  <span className="text-xs font-bold text-outline">
                    Topic {district.topicId} · Campaign ≥1★
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Cute Selected Patio Action Bar */}
      <div className="bg-surface-container-lowest rounded-3xl p-4 sm:p-5 shadow-[0_5px_0_0_#e5ddcc] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="w-14 h-14 rounded-full bg-secondary-fixed p-0.5 shadow-[0_3px_0_0_#b8851b] shrink-0">
            <GameImage
              src={STITCH_IMAGES.donaPatioAvatar}
              alt="Don Euro Gardener"
              className="w-full h-full rounded-full object-cover"
              fallbackIcon="local_florist"
            />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-display text-base font-bold text-on-surface">
                {selectedDistrict.name}
              </span>
              <span className="text-xs font-extrabold text-tertiary">
                {isSelectedUnlocked ? `Bloom Lvl ${selectedBloom}` : 'Locked'}
              </span>
            </div>
            <p className="text-sm font-semibold text-on-surface-variant mt-0.5">
              {statusNotice ||
                (isSelectedUnlocked ? selectedDistrict.donaQuote : selectedDistrict.lockedQuote)}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleInspectorAction}
          className={`text-sm font-black px-5 py-3 rounded-2xl active:translate-y-1 transition-all shrink-0 cursor-pointer whitespace-nowrap ${
            isSelectedUnlocked
              ? 'bg-secondary-container text-on-secondary-fixed shadow-[0_4px_0_0_#b8851b]'
              : 'bg-primary-container text-on-primary shadow-[0_4px_0_0_#164387]'
          }`}
        >
          {isSelectedUnlocked ? `Water Patio (€${upgradeCost})` : 'Go to Map'}
        </button>
      </div>
    </div>
  );
};
