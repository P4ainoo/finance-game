import React, { useEffect, useState } from 'react';
import { CAMPAIGN_NODES, DISTRICT_NODE_ORDER, STITCH_IMAGES } from '../data/gameData';
import { useGame } from '../context/GameContext';
import { GameImage } from '../components/GameImage';
import { VaultLockSvg } from '../components/SvgIllustrations';

export const CampaignMapScreen: React.FC = () => {
  const {
    progress,
    totalStars,
    allSixDistrictsCompleted,
    isBossUnlocked,
    isDistrictCampaignUnlocked,
    canEnterDistrict,
    toggleFreePracticeMode,
    navigate,
    playSound,
  } = useGame();

  const [selectedNodeId, setSelectedNodeId] = useState<string>(() => {
    const firstPending = DISTRICT_NODE_ORDER.find(
      (id) => isDistrictCampaignUnlocked(id) && !(progress.completedNodes[id]?.stars >= 1)
    );
    return firstPending || 'node1';
  });
  const [drawerPulse, setDrawerPulse] = useState(false);

  useEffect(() => {
    const firstPending = DISTRICT_NODE_ORDER.find(
      (id) => isDistrictCampaignUnlocked(id) && !(progress.completedNodes[id]?.stars >= 1)
    );
    if (firstPending && !progress.completedNodes[selectedNodeId]) {
      setSelectedNodeId(firstPending);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [progress.completedNodes]);

  const selectedNode =
    CAMPAIGN_NODES.find((n) => n.id === selectedNodeId) || CAMPAIGN_NODES[0];

  const handleSelectNode = (nodeId: string) => {
    playSound('click');
    setSelectedNodeId(nodeId);
    setDrawerPulse(true);
    setTimeout(() => setDrawerPulse(false), 180);
  };

  const handleEnterSelected = () => {
    if (!canEnterDistrict(selectedNode.id)) {
      playSound('wrong');
      return;
    }
    playSound('click');
    if (selectedNode.isBoss) {
      navigate({ type: 'boss-fight' });
    } else {
      navigate({ type: 'question', nodeId: selectedNode.id });
    }
  };

  const selectedStars = progress.completedNodes[selectedNode.id]?.stars ?? 0;
  const selectedCampaignOpen = isDistrictCampaignUnlocked(selectedNode.id);
  const selectedEnterable = canEnterDistrict(selectedNode.id);
  const clearedDistrictsCount = DISTRICT_NODE_ORDER.filter(
    (id) => (progress.completedNodes[id]?.stars ?? 0) >= 1
  ).length;

  const nodePositions: Record<string, string> = {
    node1: 'justify-center translate-x-2',
    node2: 'justify-end pr-6 sm:pr-10',
    node3: 'justify-start pl-6 sm:pl-10',
    node4: 'justify-center translate-x-4',
    node5: 'justify-end pr-10 sm:pr-14',
    node6: 'justify-start pl-8 sm:pl-12',
  };

  const activeCampaignNodeId =
    DISTRICT_NODE_ORDER.find(
      (id) => isDistrictCampaignUnlocked(id) && !(progress.completedNodes[id]?.stars >= 1)
    ) || (allSixDistrictsCompleted ? 'boss' : 'node1');

  return (
    <div className="flex flex-col w-full pb-28 md:pb-10 pt-3">
      <div className="px-4 max-w-6xl mx-auto w-full flex flex-col lg:grid lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Sunny Photo Hero + Mode Toggle + Photo Trail */}
        <div className="lg:col-span-7 w-full flex flex-col gap-4">
          {progress.demoUnlock && (
            <div className="rounded-2xl bg-tertiary-fixed text-on-tertiary-fixed px-4 py-2 shadow-[0_3px_0_0_#71dc92] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="material-symbols-outlined icon-filled text-lg shrink-0">
                  lock_open
                </span>
                <span className="text-xs font-extrabold truncate">
                  Demo Unlock On — All districts &amp; The Auditor open
                </span>
              </div>
              <span className="text-[10px] font-black uppercase bg-surface-container-lowest px-2 py-0.5 rounded-full shrink-0">
                DEMO
              </span>
            </div>
          )}

          {/* Sunny Córdoba Photo Hero Banner */}
          <div className="relative h-40 sm:h-44 rounded-3xl overflow-hidden shadow-[0_6px_0_0_#e5ddcc] bg-inverse-surface">
            <GameImage
              src={STITCH_IMAGES.cordobaBanner}
              alt="Sunny Córdoba patio quest"
              className="w-full h-full object-cover"
              fallbackIcon="castle"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/90 via-inverse-surface/35 to-transparent" />

            <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-secondary-fixed p-0.5 shadow-[0_3px_0_0_#b8851b] shrink-0">
                  <GameImage
                    src={STITCH_IMAGES.donEuroHero}
                    alt="Don Euro"
                    className="w-full h-full rounded-full object-cover"
                    fallbackIcon="euro"
                  />
                </div>
                <div className="min-w-0 text-white">
                  <span className="text-[11px] font-black uppercase tracking-wider text-secondary-fixed">
                    Day {progress.streakDays} Streak · {clearedDistrictsCount}/6 Districts
                  </span>
                  <h1 className="font-display text-xl sm:text-2xl font-bold leading-tight truncate">
                    Córdoba Treasury Trail
                  </h1>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <div className="bg-surface-container-lowest/95 text-on-surface px-3 py-1.5 rounded-2xl shadow-sm text-right">
                  <span className="text-[10px] font-black uppercase text-tertiary block leading-none">
                    Treasury
                  </span>
                  <span className="text-sm sm:text-base font-black tabular-nums">
                    €{progress.coins.toLocaleString()}
                  </span>
                </div>
                <div className="bg-secondary-container text-on-secondary-fixed px-3 py-1.5 rounded-2xl shadow-sm text-center">
                  <span className="text-[10px] font-black uppercase block leading-none">Stars</span>
                  <span className="text-sm sm:text-base font-black tabular-nums">
                    {totalStars}/18 ★
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Clean Mode Toggle */}
          <div className="bg-surface-container-lowest rounded-2xl p-2.5 shadow-[0_4px_0_0_#e5ddcc] flex flex-col gap-1.5">
            <div className="bg-surface-container-high p-1 rounded-xl grid grid-cols-2 gap-1">
              <button
                type="button"
                onClick={() => {
                  if (progress.freePracticeMode) {
                    playSound('click');
                    toggleFreePracticeMode();
                  }
                }}
                className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-extrabold transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
                  !progress.freePracticeMode
                    ? 'bg-primary-container text-on-primary shadow-[0_3px_0_0_#164387]'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <span className="material-symbols-outlined icon-filled text-base">military_tech</span>
                <span>Campaign</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!progress.freePracticeMode) {
                    playSound('click');
                    toggleFreePracticeMode();
                  }
                }}
                className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-extrabold transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
                  progress.freePracticeMode
                    ? 'bg-secondary-container text-on-secondary-fixed shadow-[0_3px_0_0_#b8851b]'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <span className="material-symbols-outlined icon-filled text-base">school</span>
                <span>Free-Practice</span>
              </button>
            </div>
            <p className="text-xs font-semibold text-on-surface-variant text-center">
              {progress.freePracticeMode
                ? 'All 6 topics open for practice · 50% XP, no stars or patio blooms'
                : 'Score ≥1★ to unlock the next district & bloom its patio'}
            </p>
          </div>

          {/* Winding Córdoba Photo-Node Trail */}
          <div className="relative w-full py-2 max-w-[460px] mx-auto">
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 400 1040"
              aria-hidden="true"
            >
              <path
                d="M 200 60 C 330 120, 340 230, 200 300 C 60 370, 70 490, 200 560 C 330 630, 320 750, 200 820 C 90 880, 100 960, 200 1000"
                stroke="#e8dfd0"
                strokeLinecap="round"
                strokeWidth="26"
              />
              <path
                d="M 200 60 C 330 120, 340 230, 200 300 C 60 370, 70 490, 200 560 C 330 630, 320 750, 200 820 C 90 880, 100 960, 200 1000"
                stroke="#fffcf6"
                strokeDasharray="2 18"
                strokeLinecap="round"
                strokeWidth="10"
              />
            </svg>

            <div className="relative z-10 flex flex-col gap-10 py-4">
              {CAMPAIGN_NODES.filter((n) => !n.isBoss).map((node) => {
                const campaignOpen = isDistrictCampaignUnlocked(node.id);
                const enterable = canEnterDistrict(node.id);
                const record = progress.completedNodes[node.id];
                const stars = record?.stars ?? 0;
                const isCompleted = stars >= 1;
                const isCurrentHero = activeCampaignNodeId === node.id;
                const isSelected = selectedNodeId === node.id;
                const align = nodePositions[node.id] || 'justify-center';

                return (
                  <div key={node.id} className={`flex items-center ${align} relative`}>
                    <button
                      type="button"
                      onClick={() => handleSelectNode(node.id)}
                      className="flex flex-col items-center group cursor-pointer relative"
                    >
                      {isCurrentHero && (
                        <div className="absolute -top-7 bg-secondary-container text-on-secondary-fixed text-[11px] font-black px-2.5 py-0.5 rounded-full shadow-[0_3px_0_0_#b8851b] animate-bounce z-30 flex items-center gap-1 whitespace-nowrap">
                          <span className="material-symbols-outlined icon-filled text-xs">
                            play_arrow
                          </span>
                          <span>TOPIC {node.topicId}</span>
                        </div>
                      )}

                      <div className="relative">
                        {/* Cute Don Euro walking companion badge on active node */}
                        {isCurrentHero && (
                          <div className="absolute -left-11 top-2 w-12 h-12 rounded-full bg-secondary-fixed p-0.5 shadow-[0_3px_0_0_#b8851b] z-20">
                            <GameImage
                              src={STITCH_IMAGES.donEuroHero}
                              alt="Don Euro"
                              className="w-full h-full rounded-full object-cover"
                              fallbackIcon="euro"
                            />
                          </div>
                        )}

                        {isCompleted && (
                          <div className="absolute -top-2 -right-3 bg-tertiary-container text-on-tertiary px-2 py-0.5 rounded-full shadow-sm z-20 flex items-center gap-0.5">
                            <span className="material-symbols-outlined icon-filled text-xs">
                              local_florist
                            </span>
                            <span className="text-[11px] font-black">
                              {Math.round((record?.bestAccuracy || 0.5) * 100)}%
                            </span>
                          </div>
                        )}

                        {/* Circular Photo-Badge District Node */}
                        <div
                          className={`${
                            isCurrentHero ? 'w-26 h-26' : 'w-22 h-22'
                          } rounded-full p-1 transition-transform active:translate-y-1 relative overflow-hidden ${
                            isCompleted
                              ? 'bg-tertiary-container shadow-[0_5px_0_0_#005229]'
                              : campaignOpen
                              ? 'bg-primary-container shadow-[0_6px_0_0_#164387]'
                              : enterable
                              ? 'bg-secondary-container shadow-[0_5px_0_0_#b8851b]'
                              : 'bg-surface-container-high shadow-[0_5px_0_0_#c2c6d4]'
                          } ${isSelected ? 'ring-4 ring-secondary-container' : ''}`}
                        >
                          <div className="w-full h-full rounded-full overflow-hidden relative bg-surface-container">
                            <GameImage
                              src={node.imageUrl}
                              alt={node.name}
                              className={`w-full h-full object-cover ${
                                enterable ? '' : 'grayscale opacity-35'
                              }`}
                              fallbackIcon={node.icon}
                            />
                            {!enterable && (
                              <div className="absolute inset-0 bg-inverse-surface/45 flex items-center justify-center">
                                <VaultLockSvg />
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="mt-2 bg-surface-container-lowest px-3.5 py-1.5 rounded-2xl shadow-[0_3px_0_0_#e5ddcc] text-center max-w-[168px]">
                        <p className="text-sm font-extrabold text-on-surface truncate">
                          {node.topicId}. {node.shortName}
                        </p>
                        <div className="flex items-center justify-center gap-0.5 mt-0.5">
                          {campaignOpen ? (
                            [0, 1, 2].map((i) => (
                              <span
                                key={i}
                                className={`material-symbols-outlined text-xs ${
                                  i < stars
                                    ? 'icon-filled text-secondary-container'
                                    : 'text-surface-container-highest'
                                }`}
                              >
                                star
                              </span>
                            ))
                          ) : (
                            <span className="text-[11px] font-extrabold text-outline">
                              {progress.freePracticeMode ? 'Practice' : `Need Topic ${node.topicId - 1}`}
                            </span>
                          )}
                        </div>
                      </div>
                    </button>
                  </div>
                );
              })}

              {/* BOSS NODE: THE AUDITOR */}
              <div className="flex items-center justify-center mt-2 mb-4 relative">
                <button
                  type="button"
                  onClick={() => handleSelectNode('boss')}
                  className="flex flex-col items-center relative group cursor-pointer"
                >
                  <div className="bg-inverse-surface text-inverse-on-surface text-xs font-extrabold px-3 py-1 rounded-full shadow-sm mb-2 flex items-center gap-1.5">
                    <span
                      className={`material-symbols-outlined text-sm ${
                        isBossUnlocked ? 'text-tertiary-fixed-dim' : 'text-error'
                      }`}
                    >
                      {isBossUnlocked ? 'lock_open' : 'lock'}
                    </span>
                    <span>
                      {progress.bossDefeated
                        ? 'Audit Defeated!'
                        : isBossUnlocked
                        ? 'Boss Open! (15 Qs · 20s)'
                        : `Locked (${clearedDistrictsCount}/6 Cleared)`}
                    </span>
                  </div>

                  <div
                    className={`relative w-28 h-28 rounded-3xl p-1 transition-transform active:translate-y-1 ${
                      isBossUnlocked
                        ? 'bg-error shadow-[0_6px_0_0_#93000a]'
                        : 'bg-surface-container-high shadow-[0_6px_0_0_#c2c6d4]'
                    } ${selectedNodeId === 'boss' ? 'ring-4 ring-secondary-container' : ''}`}
                  >
                    <div className="w-full h-full rounded-[20px] overflow-hidden relative bg-inverse-surface">
                      <GameImage
                        src={STITCH_IMAGES.bossAuditorPortrait}
                        alt="The Auditor"
                        className={`w-full h-full object-cover ${
                          isBossUnlocked ? '' : 'grayscale opacity-45'
                        }`}
                        fallbackIcon="gavel"
                      />
                      {!isBossUnlocked && (
                        <div className="absolute inset-0 bg-inverse-surface/40 flex items-center justify-center">
                          <span className="material-symbols-outlined text-white text-3xl">lock</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="mt-2 bg-surface-container-lowest px-4 py-1.5 rounded-2xl shadow-[0_3px_0_0_#e5ddcc] text-center">
                    <p
                      className={`font-display text-base font-bold ${
                        isBossUnlocked ? 'text-error' : 'text-on-surface-variant'
                      }`}
                    >
                      The Auditor
                    </p>
                    <p className="text-xs font-semibold text-outline">15 Qs · 20s Timer</p>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Sticky Column: Photo District Drawer + Quick Drill */}
        <div className="lg:col-span-5 w-full flex flex-col gap-4 lg:sticky lg:top-24">
          {/* Active Node Photo Drawer */}
          <div
            className={`w-full bg-surface-container-lowest rounded-3xl overflow-hidden shadow-[0_6px_0_0_#e5ddcc] transition-transform duration-150 ${
              drawerPulse ? 'scale-[1.02]' : 'scale-100'
            }`}
          >
            {/* Big Sunny District Photo Header */}
            <div className="relative h-44 w-full bg-surface-container">
              <GameImage
                src={selectedNode.imageUrl}
                alt={selectedNode.name}
                className="w-full h-full object-cover"
                fallbackIcon={selectedNode.icon}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/90 via-inverse-surface/25 to-transparent" />

              <div className="absolute top-3 left-3 flex items-center gap-1.5">
                <span className="bg-surface-container-lowest/95 text-on-surface text-xs px-2.5 py-0.5 rounded-full font-black shadow-sm">
                  {selectedNode.trialLabel}
                </span>
                {progress.freePracticeMode && !selectedNode.isBoss && (
                  <span className="bg-secondary-container text-on-secondary-fixed text-[11px] px-2.5 py-0.5 rounded-full font-black shadow-sm">
                    PRACTICE
                  </span>
                )}
              </div>

              <div className="absolute top-3 right-3 bg-surface-container-lowest/95 text-on-surface px-2.5 py-0.5 rounded-full text-xs font-black shadow-sm tabular-nums">
                {selectedStars}/{selectedNode.maxStars} ★
              </div>

              <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-2 text-white">
                <div className="min-w-0">
                  <h2 className="font-display text-2xl font-bold leading-tight truncate">
                    {selectedNode.name}
                  </h2>
                  <p className="text-xs font-semibold text-white/90 truncate">
                    {selectedNode.description}
                  </p>
                </div>
                <span className="text-xs font-black bg-secondary-container text-on-secondary-fixed px-2.5 py-1 rounded-xl shrink-0 tabular-nums">
                  {selectedNode.isBoss ? '+€500' : '+€100/Q'}
                </span>
              </div>
            </div>

            <div className="p-4 flex flex-col gap-3">
              {/* Two Clean Focus Tiles */}
              <div className="grid grid-cols-2 gap-2">
                <div className="bg-surface-container-low p-2.5 rounded-xl flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-lg">
                    hourglass_top
                  </span>
                  <span className="text-xs font-extrabold text-on-surface truncate">
                    {selectedNode.objectives[0]}
                  </span>
                </div>
                <div className="bg-surface-container-low p-2.5 rounded-xl flex items-center gap-2">
                  <span className="material-symbols-outlined text-tertiary text-lg">
                    receipt_long
                  </span>
                  <span className="text-xs font-extrabold text-on-surface truncate">
                    {selectedNode.objectives[1]}
                  </span>
                </div>
              </div>

              {/* Primary CTA */}
              {selectedEnterable ? (
                <button
                  type="button"
                  onClick={handleEnterSelected}
                  className={`w-full min-h-[52px] py-3 rounded-2xl font-black text-base active:translate-y-1 transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    selectedNode.isBoss
                      ? 'bg-error text-on-error shadow-[0_4px_0_0_#93000a]'
                      : progress.freePracticeMode
                      ? 'bg-secondary-container text-on-secondary-fixed shadow-[0_4px_0_0_#b8851b]'
                      : 'bg-primary-container text-on-primary shadow-[0_4px_0_0_#164387]'
                  }`}
                >
                  <span className="material-symbols-outlined icon-filled text-2xl">
                    {selectedNode.isBoss ? 'gavel' : 'play_circle'}
                  </span>
                  <span>
                    {selectedNode.isBoss
                      ? 'Challenge The Auditor'
                      : progress.freePracticeMode
                      ? 'Start Practice (50% XP)'
                      : selectedCampaignOpen
                      ? 'Enter District'
                      : 'Enter District'}
                  </span>
                </button>
              ) : (
                <div className="flex flex-col gap-2">
                  <button
                    type="button"
                    disabled
                    className="w-full min-h-[50px] py-3 rounded-2xl font-black text-sm bg-surface-container-high text-outline shadow-[0_4px_0_0_#c2c6d4] flex items-center justify-center gap-2 cursor-not-allowed"
                  >
                    <span className="material-symbols-outlined text-xl">lock</span>
                    <span>
                      {selectedNode.isBoss
                        ? `Clear All 6 Districts (${clearedDistrictsCount}/6)`
                        : `Clear Topic ${selectedNode.topicId - 1} First`}
                    </span>
                  </button>
                  {!selectedNode.isBoss && (
                    <button
                      type="button"
                      onClick={() => {
                        playSound('click');
                        toggleFreePracticeMode();
                      }}
                      className="text-xs font-extrabold text-primary underline cursor-pointer text-center"
                    >
                      Preview in Free-Practice Mode
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Cute Compact Daily Drill Strip */}
          <div className="bg-surface-container-lowest rounded-2xl p-3 shadow-[0_4px_0_0_#e5ddcc] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <GameImage
                src={STITCH_IMAGES.cabinet1Icon}
                alt="Profit or Cash Drill"
                className="w-12 h-12 rounded-xl object-cover shrink-0"
                fallbackIcon="bolt"
              />
              <div className="min-w-0">
                <p className="text-sm font-extrabold text-on-surface truncate">
                  Profit or Cash? Drill
                </p>
                <p className="text-xs text-tertiary font-bold truncate">Quick swipe mini-game</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                playSound('click');
                navigate({ type: 'mini-game-1' });
              }}
              className="h-10 px-4 rounded-xl bg-secondary-container text-on-secondary-fixed text-sm font-black shadow-[0_3px_0_0_#b8851b] active:translate-y-1 transition-transform flex items-center gap-1 shrink-0 cursor-pointer whitespace-nowrap"
            >
              <span>Play</span>
              <span className="material-symbols-outlined text-base">arrow_forward</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
