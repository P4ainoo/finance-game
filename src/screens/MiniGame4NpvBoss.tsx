import React, { useState } from 'react';
import {
  PATIOS_ESCENA_NPV_CARDS,
  STITCH_IMAGES,
  TRANSFER_CASE_NPV_CARDS,
} from '../data/gameData';
import { NpvYearCard } from '../types/game';
import { useGame } from '../context/GameContext';
import { GameImage } from '../components/GameImage';

interface NpvScenario {
  id: string;
  label: string;
  discountRate: number;
  initialOutlay: number;
  cards: NpvYearCard[];
}

const COURSE_NPV_SCENARIOS: NpvScenario[] = [
  {
    id: 'patios-escena',
    label: 'Round 1: Patios en Escena (8%)',
    discountRate: 0.08,
    initialOutlay: 60000,
    cards: PATIOS_ESCENA_NPV_CARDS,
  },
  {
    id: 'transfer-case',
    label: 'Transfer Case (10%)',
    discountRate: 0.1,
    initialOutlay: 20000,
    cards: TRANSFER_CASE_NPV_CARDS,
  },
];

function createRandomNpvScenario(): NpvScenario {
  const rate = [0.06, 0.08, 0.1][Math.floor(Math.random() * 3)];
  const outlay = [25000, 35000, 45000][Math.floor(Math.random() * 3)];
  const base = Math.round(outlay * 0.34);
  return {
    id: `rand-${Date.now()}`,
    label: `Randomized (${Math.round(rate * 100)}%)`,
    discountRate: rate,
    initialOutlay: outlay,
    cards: [
      { year: 1, nominal: base },
      { year: 2, nominal: base + 2000 },
      { year: 3, nominal: base + 4500 },
      { year: 4, nominal: base + 6000 },
    ],
  };
}

function calcPvExact(nominal: number, year: number, rate: number): number {
  return nominal / Math.pow(1 + rate, year);
}

function formatEur2(val: number): string {
  const sign = val > 0 ? '+' : val < 0 ? '-' : '';
  return `${sign}€${Math.abs(val).toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export const MiniGame4NpvBoss: React.FC = () => {
  const { earnCoinsAndXp, markArcadeBossDefeated, goToTab, playSound } = useGame();
  const [scenario, setScenario] = useState<NpvScenario>(COURSE_NPV_SCENARIOS[0]);
  const [placedYears, setPlacedYears] = useState<number[]>([]);
  const [bossDefeated, setBossDefeated] = useState(false);

  const selectScenario = (next: NpvScenario) => {
    playSound('click');
    setScenario(next);
    setPlacedYears([]);
    setBossDefeated(false);
  };

  const totalPv = placedYears.reduce((sum, yr) => {
    const card = scenario.cards.find((c) => c.year === yr);
    return sum + (card ? calcPvExact(card.nominal, card.year, scenario.discountRate) : 0);
  }, 0);

  const netNpv = totalPv - scenario.initialOutlay;
  const totalCards = scenario.cards.length;
  const hpRemaining = bossDefeated
    ? 0
    : Math.max(0, 100 - Math.round((placedYears.length / totalCards) * 85));

  const placeCard = (year: number) => {
    if (bossDefeated || placedYears.includes(year)) return;
    playSound('coin');
    setPlacedYears((prev) => [...prev, year]);
  };

  const handleStrikeBoss = () => {
    if (placedYears.length < totalCards || bossDefeated) return;
    playSound('victory');
    earnCoinsAndXp(250, 80);
    markArcadeBossDefeated();
    setBossDefeated(true);
  };

  const handleReplay = () => {
    playSound('click');
    setPlacedYears([]);
    setBossDefeated(false);
  };

  return (
    <div className="flex flex-col w-full max-w-[540px] mx-auto px-4 pb-10 pt-2 gap-4">
      {/* Course Scenario Switcher */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {COURSE_NPV_SCENARIOS.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => selectScenario(s)}
            className={`px-3 py-1.5 rounded-full text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer transition-all ${
              scenario.id === s.id
                ? 'bg-primary-container text-on-primary shadow-[0_3px_0_0_#164387]'
                : 'bg-surface-container-lowest text-on-surface shadow-[0_3px_0_0_#d9d6ff]'
            }`}
          >
            {s.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => selectScenario(createRandomNpvScenario())}
          className={`px-3 py-1.5 rounded-full text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer transition-all ${
            scenario.id.startsWith('rand-')
              ? 'bg-secondary-container text-on-secondary-fixed shadow-[0_3px_0_0_#b8851b]'
              : 'bg-surface-container-lowest text-secondary shadow-[0_3px_0_0_#d9d6ff]'
          }`}
        >
          + Randomized Case
        </button>
      </div>

      {/* Boss Arena Header Card */}
      <section className="relative overflow-hidden rounded-xl bg-inverse-surface text-inverse-on-surface p-4 shadow-lg">
        <div className="flex items-center gap-4 relative z-10">
          <div className="relative shrink-0">
            <GameImage
              src={STITCH_IMAGES.donInflacion}
              alt="Don Inflación"
              className="w-16 h-16 rounded-xl object-cover shadow-md bg-surface-container-highest"
              fallbackIcon="whatshot"
            />
            <span className="absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-full bg-error text-on-error text-xs font-extrabold shadow-sm">
              TOPIC 5
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-1">
              <h2 className="text-xl font-bold truncate">Don Inflación</h2>
              <span className="text-sm font-extrabold text-secondary-fixed shrink-0 tabular-nums">
                {bossDefeated ? 'DEFEATED!' : `${hpRemaining}% HP`}
              </span>
            </div>
            <p className="text-sm font-semibold text-primary-fixed-dim truncate">
              Outlay I₀ = €{scenario.initialOutlay.toLocaleString()} · {scenario.label}
            </p>
            <div className="mt-1.5 w-full h-4 rounded-full bg-on-surface/40 p-0.5 overflow-hidden">
              <div
                className="h-full rounded-full bg-error transition-all duration-500 ease-out"
                style={{ width: `${hpRemaining}%` }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* HUD Strip: Discount Rate Badge & Live NPV Counter */}
      <section className="grid grid-cols-2 gap-2">
        <div className="rounded-xl bg-secondary-container text-on-secondary-container p-3 shadow-[0_4px_0_0_#B8851B] flex items-center justify-between">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="material-symbols-outlined icon-filled text-xl shrink-0">percent</span>
            <div className="min-w-0">
              <div className="text-xs font-extrabold uppercase tracking-wide opacity-80 truncate">
                Discount Rate (k)
              </div>
              <div className="text-2xl font-extrabold">
                {Math.round(scenario.discountRate * 100)}%
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-surface-container-lowest text-on-surface p-3 shadow-[0_4px_0_0_#D8D2C4] flex items-center justify-between">
          <div className="min-w-0">
            <div className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wide truncate">
              NPV (PV − I₀)
            </div>
            <div
              className={`text-xl sm:text-2xl font-extrabold tabular-nums ${
                netNpv >= 0 ? 'text-tertiary-container' : 'text-error'
              }`}
            >
              {formatEur2(netNpv)}
            </div>
          </div>
          <span
            className={`material-symbols-outlined icon-filled text-2xl shrink-0 ${
              netNpv >= 0 ? 'text-tertiary-container' : 'text-error'
            }`}
          >
            {netNpv >= 0 ? 'trending_up' : 'trending_down'}
          </span>
        </div>
      </section>

      {/* PV vs Outlay Formula Bar */}
      <div className="bg-surface-container-lowest rounded-xl px-4 py-2.5 shadow-[0_3px_0_0_#d9d6ff] flex items-center justify-between text-xs font-extrabold">
        <span className="text-on-surface-variant">
          Discounted PV Sum: <strong className="text-primary tabular-nums">{formatEur2(totalPv)}</strong>
        </span>
        <span className="text-error tabular-nums">
          Outlay I₀: −€{scenario.initialOutlay.toLocaleString()}
        </span>
      </div>

      {/* Timeline Dropzone */}
      <section className="rounded-xl bg-surface-container-low p-4 shadow-sm flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-extrabold text-on-surface">Project Cash Flow Timeline</h3>
          <span className="text-xs font-extrabold text-primary bg-primary-fixed px-2.5 py-1 rounded-full tabular-nums">
            {placedYears.length} / {totalCards} Placed
          </span>
        </div>

        <div className={`grid gap-2 ${totalCards === 4 ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-3'}`}>
          {scenario.cards.map((item) => {
            const isPlaced = placedYears.includes(item.year);
            const pv = calcPvExact(item.nominal, item.year, scenario.discountRate);
            return (
              <div
                key={item.year}
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => {
                  e.preventDefault();
                  const droppedYear = Number(e.dataTransfer.getData('text/plain'));
                  if (droppedYear === item.year) {
                    placeCard(item.year);
                  }
                }}
                onClick={() => placeCard(item.year)}
                className={`rounded-xl p-2 min-h-[108px] flex flex-col items-center justify-center text-center gap-1 transition-all cursor-pointer ${
                  isPlaced
                    ? 'bg-tertiary-fixed text-on-tertiary-fixed shadow-[0_4px_0_0_#1E6D3E]'
                    : 'bg-surface-container-lowest shadow-inner'
                }`}
              >
                <span
                  className={`text-xs font-extrabold ${
                    isPlaced ? 'text-on-tertiary-fixed' : 'text-on-surface-variant'
                  }`}
                >
                  Year {item.year}
                </span>
                {isPlaced ? (
                  <>
                    <span className="text-base font-extrabold tabular-nums">
                      {formatEur2(pv)}
                    </span>
                    <span className="text-[11px] font-extrabold opacity-80">PV</span>
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-outline-variant text-2xl">
                      add_circle
                    </span>
                    <span className="text-xs font-semibold text-outline">Drop here</span>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Draggable / Tappable Year Cards Deck */}
      <section className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-extrabold text-on-surface">Cash Flow Cards</h3>
          <span className="text-sm font-semibold text-on-surface-variant">
            Drag or tap to place
          </span>
        </div>

        <div className="flex flex-col gap-2">
          {scenario.cards.map((card) => {
            const isPlaced = placedYears.includes(card.year);
            const pv = calcPvExact(card.nominal, card.year, scenario.discountRate);
            return (
              <button
                key={card.year}
                type="button"
                draggable={!isPlaced}
                disabled={isPlaced}
                onDragStart={(e) => e.dataTransfer.setData('text/plain', String(card.year))}
                onClick={() => placeCard(card.year)}
                className={`w-full rounded-xl bg-surface-container-lowest text-on-surface p-3.5 shadow-[0_4px_0_0_#D8D2C4] active:translate-y-1 active:shadow-none transition-all flex items-center justify-between text-left cursor-pointer ${
                  isPlaced ? 'opacity-40 pointer-events-none' : ''
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-primary-fixed text-on-primary-fixed flex items-center justify-center text-base font-extrabold shrink-0">
                    Y{card.year}
                  </div>
                  <div className="min-w-0">
                    <div className="text-base font-extrabold truncate">
                      Year {card.year} Cash Flow
                    </div>
                    <div className="text-sm font-semibold text-on-surface-variant truncate tabular-nums">
                      Nominal: €{card.nominal.toLocaleString()}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <span className="text-sm font-extrabold text-primary tabular-nums">
                    {formatEur2(pv)} PV
                  </span>
                  <span className="material-symbols-outlined text-outline">drag_indicator</span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Action CTA */}
      <div className="pt-1 flex flex-col gap-2">
        <button
          type="button"
          disabled={placedYears.length < totalCards || bossDefeated}
          onClick={handleStrikeBoss}
          className={`w-full min-h-[52px] rounded-xl text-base font-extrabold shadow-[0_4px_0_0_#164387] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-60 ${
            bossDefeated
              ? 'bg-tertiary-container text-on-tertiary shadow-[0_4px_0_0_#00572b]'
              : 'bg-primary-container text-on-primary'
          }`}
        >
          <span className="material-symbols-outlined icon-filled">bolt</span>
          <span>
            {bossDefeated
              ? 'Boss Defeated! +€250 & +80 XP'
              : placedYears.length === totalCards
              ? `Unleash ${formatEur2(netNpv)} NPV Strike!`
              : `Place All ${totalCards} Years to Strike`}
          </span>
        </button>

        {bossDefeated && (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleReplay}
              className="flex-1 h-11 rounded-xl bg-surface-container-low text-on-surface text-sm font-extrabold shadow-[0_3px_0_0_#d9d6ff] cursor-pointer"
            >
              Replay Case
            </button>
            <button
              type="button"
              onClick={() => {
                playSound('click');
                goToTab('mini-games');
              }}
              className="flex-1 h-11 rounded-xl bg-secondary-container text-on-secondary-fixed text-sm font-extrabold shadow-[0_3px_0_0_#b8851b] cursor-pointer"
            >
              Back to Arcade
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
