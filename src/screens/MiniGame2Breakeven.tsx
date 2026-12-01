import React, { useState } from 'react';
import { useGame } from '../context/GameContext';

interface BreakEvenCase {
  id: string;
  label: string;
  fixedCost: number;
  variableCost: number;
  defaultPrice: number;
  defaultPlaces: number;
  maxCapacity: number;
  minPrice: number;
  maxPrice: number;
}

const COURSE_CASES: BreakEvenCase[] = [
  {
    id: 'paseos-base',
    label: 'Paseos del Mirador (€30)',
    fixedCost: 4000,
    variableCost: 10,
    defaultPrice: 30,
    defaultPlaces: 250,
    maxCapacity: 300,
    minPrice: 12,
    maxPrice: 50,
  },
  {
    id: 'paseos-discount',
    label: 'Discount €25 (q₀ = 267)',
    fixedCost: 4000,
    variableCost: 10,
    defaultPrice: 25,
    defaultPlaces: 267,
    maxCapacity: 300,
    minPrice: 12,
    maxPrice: 50,
  },
  {
    id: 'patios-sabores',
    label: 'Patios y Sabores (€25)',
    fixedCost: 1800,
    variableCost: 5,
    defaultPrice: 25,
    defaultPlaces: 120,
    maxCapacity: 200,
    minPrice: 8,
    maxPrice: 45,
  },
];

function createRandomCase(): BreakEvenCase {
  const fixedOptions = [2400, 3000, 3600, 4200, 4800];
  const varOptions = [6, 8, 10, 12];
  const f = fixedOptions[Math.floor(Math.random() * fixedOptions.length)];
  const v = varOptions[Math.floor(Math.random() * varOptions.length)];
  const p = v + 12 + Math.floor(Math.random() * 14);
  const cap = 300;
  return {
    id: `rand-${Date.now()}`,
    label: 'Randomized Case',
    fixedCost: f,
    variableCost: v,
    defaultPrice: p,
    defaultPlaces: Math.min(cap, Math.ceil(f / (p - v)) + 25),
    maxCapacity: cap,
    minPrice: v + 2,
    maxPrice: v + 40,
  };
}

function formatEuro(amount: number) {
  const sign = amount > 0 ? '+' : amount < 0 ? '-' : '';
  return `${sign}€${Math.abs(amount).toLocaleString('en-US')}`;
}

export const MiniGame2Breakeven: React.FC = () => {
  const { progress, earnCoinsAndXp, updateHighScore, playSound } = useGame();
  const [activeCase, setActiveCase] = useState<BreakEvenCase>(COURSE_CASES[0]);
  const [price, setPrice] = useState(COURSE_CASES[0].defaultPrice);
  const [places, setPlaces] = useState(COURSE_CASES[0].defaultPlaces);
  const [savedToast, setSavedToast] = useState(false);

  const selectCase = (c: BreakEvenCase) => {
    playSound('click');
    setActiveCase(c);
    setPrice(c.defaultPrice);
    setPlaces(c.defaultPlaces);
    setSavedToast(false);
  };

  const margin = price - activeCase.variableCost;
  const breakEvenPlaces =
    margin > 0 ? Math.ceil(activeCase.fixedCost / margin) : Infinity;
  const netResult = places * margin - activeCase.fixedCost;
  const isProfitable = netResult > 0;
  const crossedThreshold = Number.isFinite(breakEvenPlaces) && places >= breakEvenPlaces && isProfitable;
  const barPercent = Math.min(100, Math.max(0, (places / activeCase.maxCapacity) * 100));
  const bePercent =
    Number.isFinite(breakEvenPlaces)
      ? Math.min(100, Math.max(0, (breakEvenPlaces / activeCase.maxCapacity) * 100))
      : 100;

  const handleLockStrategy = () => {
    if (savedToast) return;
    playSound('coin');
    earnCoinsAndXp(50, 35);
    if (netResult > progress.highScores.miniGame2BestSurplus) {
      updateHighScore({ miniGame2BestSurplus: netResult });
    }
    setSavedToast(true);
    window.setTimeout(() => setSavedToast(false), 2000);
  };

  return (
    <div className="flex flex-col w-full max-w-[540px] mx-auto px-4 pb-10 pt-2 gap-4">
      {/* Course Preset & Randomized Switcher */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {COURSE_CASES.map((c) => {
          const isSelected = activeCase.id === c.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => selectCase(c)}
              className={`px-3 py-1.5 rounded-full text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer transition-all ${
                isSelected
                  ? 'bg-primary-container text-on-primary shadow-[0_3px_0_0_#164387]'
                  : 'bg-surface-container-lowest text-on-surface shadow-[0_3px_0_0_#d9d6ff]'
              }`}
            >
              {c.label}
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => selectCase(createRandomCase())}
          className={`px-3 py-1.5 rounded-full text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer transition-all ${
            activeCase.id.startsWith('rand-')
              ? 'bg-secondary-container text-on-secondary-fixed shadow-[0_3px_0_0_#b8851b]'
              : 'bg-surface-container-lowest text-secondary shadow-[0_3px_0_0_#d9d6ff]'
          }`}
        >
          + Randomized Case
        </button>
      </div>

      {/* Game HUD & Context Strip */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 bg-surface-container-lowest px-3.5 py-1 rounded-full shadow-[0_3px_0_0_#d9d6ff]">
          <span className="material-symbols-outlined icon-filled text-secondary-container text-xl">
            monetization_on
          </span>
          <span className="text-sm font-extrabold text-on-surface tabular-nums">
            €{progress.coins.toLocaleString()}
          </span>
        </div>

        <div className="flex items-center gap-1.5 bg-surface-container-low px-3.5 py-1 rounded-full shadow-[0_3px_0_0_#d9d6ff]">
          <span className="material-symbols-outlined icon-filled text-primary-container text-lg">
            storefront
          </span>
          <span className="text-xs font-extrabold text-on-surface-variant truncate">
            {activeCase.label}
          </span>
        </div>

        <div className="flex items-center gap-1 bg-secondary-fixed px-3.5 py-1 rounded-full shadow-[0_3px_0_0_#f9bd39]">
          <span className="material-symbols-outlined icon-filled text-error text-xl">
            local_fire_department
          </span>
          <span className="text-sm font-extrabold text-on-secondary-fixed tabular-nums">
            {progress.streakDays}d
          </span>
        </div>
      </div>

      {/* Celebratory Threshold Banner */}
      <div
        className={`flex items-center justify-between gap-2 bg-tertiary-fixed text-on-tertiary-fixed px-4 py-2.5 rounded-xl shadow-[0_4px_0_0_#71dc92] transition-all duration-300 ${
          crossedThreshold ? 'opacity-100 scale-100' : 'opacity-65 scale-98'
        }`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-tertiary-container text-on-tertiary-container flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined icon-filled text-2xl">celebration</span>
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-base font-extrabold truncate">
              {crossedThreshold
                ? `Above Break-Even (${breakEvenPlaces} places)!`
                : Number.isFinite(breakEvenPlaces)
                ? `Target q₀ = ${breakEvenPlaces} whole places`
                : 'Price must exceed variable cost!'}
            </span>
            <span className="text-xs font-semibold text-on-tertiary-fixed-variant truncate">
              Course rule: q₀ = F / (p − v) rounded up to whole places
            </span>
          </div>
        </div>
        <span className="material-symbols-outlined icon-filled text-tertiary text-2xl shrink-0">
          verified
        </span>
      </div>

      {/* Net Result & Live Bar Chart Card */}
      <div className="bg-surface-container-lowest rounded-xl p-6 shadow-[0_5px_0_0_#d9d6ff] flex flex-col gap-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-col">
            <span className="text-xs font-extrabold text-on-surface-variant uppercase tracking-wider">
              Monthly Net Result (R = q×m − F)
            </span>
            <div
              className={`text-[32px] leading-[40px] font-black tabular-nums transition-colors duration-200 ${
                isProfitable ? 'text-tertiary' : 'text-error'
              }`}
            >
              {formatEuro(netResult)}
            </div>
          </div>

          <div
            className={`px-3.5 py-1 rounded-full text-xs font-extrabold flex items-center gap-1 ${
              isProfitable
                ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                : 'bg-error-container text-on-error-container'
            }`}
          >
            <span className="material-symbols-outlined icon-filled text-base">
              {isProfitable ? 'trending_up' : 'trending_down'}
            </span>
            <span>
              {isProfitable ? 'Profitable' : netResult === 0 ? 'Break-even' : 'Below Cost'}
            </span>
          </div>
        </div>

        {/* Live Bar Chart with Dynamic Dashed Break-Even Line */}
        <div className="relative bg-surface-container-low rounded-xl p-4 pt-5 flex flex-col gap-2">
          <div className="flex items-center justify-between text-on-surface-variant text-xs font-extrabold mb-1">
            <span>Places Sold vs. Break-even q₀</span>
            <span className="text-primary text-sm font-extrabold tabular-nums">
              {places} / {activeCase.maxCapacity} max
            </span>
          </div>

          <div className="relative w-full h-14 bg-surface-container-highest rounded-xl overflow-hidden flex items-center">
            <div
              className={`h-full transition-all duration-150 rounded-r-xl flex items-center justify-end pr-2.5 ${
                isProfitable ? 'bg-tertiary-container' : 'bg-error'
              }`}
              style={{ width: `${barPercent}%` }}
            >
              <span className="text-sm font-extrabold text-on-tertiary tabular-nums">{places}</span>
            </div>

            {Number.isFinite(breakEvenPlaces) && breakEvenPlaces <= activeCase.maxCapacity && (
              <div
                className="absolute top-0 bottom-0 flex flex-col items-center pointer-events-none"
                style={{ left: `${bePercent}%` }}
              >
                <div className="h-full w-0.5 border-l-2 border-dashed border-on-surface" />
              </div>
            )}

            <div className="absolute top-0 bottom-0 right-0 flex flex-col items-center pointer-events-none">
              <div className="h-full w-1 bg-error" />
            </div>
          </div>

          <div className="relative w-full h-6 flex items-center text-xs font-extrabold text-on-surface-variant">
            <span className="absolute left-0">0</span>
            {Number.isFinite(breakEvenPlaces) && breakEvenPlaces <= activeCase.maxCapacity && (
              <span
                className="absolute -translate-x-1/2 text-on-surface flex items-center gap-1 whitespace-nowrap"
                style={{ left: `${bePercent}%` }}
              >
                <span className="w-2 h-2 rounded-full bg-on-surface inline-block" />
                q₀={breakEvenPlaces}
              </span>
            )}
            <span className="absolute right-0 text-error">{activeCase.maxCapacity} Cap</span>
          </div>
        </div>
      </div>

      {/* Sliders */}
      <div className="bg-surface-container-lowest rounded-xl p-6 shadow-[0_5px_0_0_#d9d6ff] flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined icon-filled text-secondary text-xl">
                payments
              </span>
              <label htmlFor="price-slider" className="text-base font-extrabold text-on-surface">
                Price per Place (€)
              </label>
            </div>
            <span className="px-3.5 py-1 rounded-xl bg-secondary-fixed text-on-secondary-fixed text-lg font-extrabold tabular-nums">
              €{price}
            </span>
          </div>
          <input
            id="price-slider"
            type="range"
            min={activeCase.minPrice}
            max={activeCase.maxPrice}
            step={1}
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="w-full h-4 bg-surface-container-highest rounded-full appearance-none cursor-pointer accent-primary-container"
          />
          <div className="flex justify-between text-xs font-extrabold text-on-surface-variant">
            <span>€{activeCase.minPrice}</span>
            <span>€{Math.round((activeCase.minPrice + activeCase.maxPrice) / 2)}</span>
            <span>€{activeCase.maxPrice}</span>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined icon-filled text-primary-container text-xl">
                groups
              </span>
              <label htmlFor="places-slider" className="text-base font-extrabold text-on-surface">
                Places Sold / Month
              </label>
            </div>
            <span className="px-3.5 py-1 rounded-xl bg-primary-fixed text-on-primary-fixed text-lg font-extrabold tabular-nums">
              {places}
            </span>
          </div>
          <input
            id="places-slider"
            type="range"
            min={0}
            max={activeCase.maxCapacity}
            step={1}
            value={places}
            onChange={(e) => setPlaces(Number(e.target.value))}
            className="w-full h-4 bg-surface-container-highest rounded-full appearance-none cursor-pointer accent-primary-container"
          />
          <div className="flex justify-between text-xs font-extrabold text-on-surface-variant">
            <span>0</span>
            <span>
              {Number.isFinite(breakEvenPlaces) ? `${breakEvenPlaces} (Break-even)` : '—'}
            </span>
            <span>{activeCase.maxCapacity} (Max)</span>
          </div>
        </div>
      </div>

      {/* Fixed-Cost, Variable-Cost, and Contribution Margin Panel */}
      <div className="grid grid-cols-3 gap-2">
        <div className="bg-surface-container-lowest rounded-xl p-3.5 shadow-[0_4px_0_0_#d9d6ff] flex flex-col gap-0.5">
          <span className="text-xs font-extrabold text-on-surface-variant">Fixed Cost</span>
          <span className="text-lg font-extrabold text-on-surface tabular-nums">
            €{activeCase.fixedCost.toLocaleString()}
          </span>
          <span className="text-xs font-semibold text-on-surface-variant">Monthly F</span>
        </div>
        <div className="bg-surface-container-lowest rounded-xl p-3.5 shadow-[0_4px_0_0_#d9d6ff] flex flex-col gap-0.5">
          <span className="text-xs font-extrabold text-on-surface-variant">Variable Cost</span>
          <span className="text-lg font-extrabold text-on-surface tabular-nums">
            €{activeCase.variableCost}
          </span>
          <span className="text-xs font-semibold text-on-surface-variant">Per place v</span>
        </div>
        <div className="bg-primary-fixed rounded-xl p-3.5 shadow-[0_4px_0_0_#aec6ff] flex flex-col gap-0.5">
          <span className="text-xs font-extrabold text-on-primary-fixed-variant">Margin</span>
          <span className="text-lg font-extrabold text-on-primary-fixed tabular-nums">
            €{margin}
          </span>
          <span className="text-xs font-semibold text-on-primary-fixed-variant">m = p − v</span>
        </div>
      </div>

      {/* Tactile Primary Action Button */}
      <button
        type="button"
        onClick={handleLockStrategy}
        className={`w-full py-4 px-6 rounded-xl text-base font-extrabold active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer ${
          savedToast
            ? 'bg-tertiary-container text-on-tertiary shadow-[0_4px_0_0_#00572b]'
            : 'bg-primary-container text-on-primary shadow-[0_4px_0_0_#00479c]'
        }`}
      >
        <span className="material-symbols-outlined icon-filled text-xl">
          {savedToast ? 'stars' : 'check_circle'}
        </span>
        <span>
          {savedToast ? 'Strategy Saved! +€50 & +35 XP' : 'Lock In Break-Even Strategy (+€50)'}
        </span>
      </button>
    </div>
  );
};
