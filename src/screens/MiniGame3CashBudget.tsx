import React, { useMemo, useState } from 'react';
import {
  RIBERA_CLARA_BASELINE,
  RIBERA_CLARA_CHIPS,
  RIBERA_CLARA_MIN,
  RIBERA_CLARA_OPENING,
  RIBERA_INITIAL_PLACED,
} from '../data/gameData';
import { BudgetChip } from '../types/game';
import { useGame } from '../context/GameContext';

const MONTHS = ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'] as const;

interface BudgetScenario {
  id: string;
  label: string;
  opening: number;
  minBalance: number;
  baseline: [number, number, number, number, number, number];
  chips: BudgetChip[];
  initialPlaced: Record<number, string[]>;
}

const RIBERA_SCENARIO: BudgetScenario = {
  id: 'ribera-clara',
  label: 'Round 1: Hotel Ribera Clara',
  opening: RIBERA_CLARA_OPENING,
  minBalance: RIBERA_CLARA_MIN,
  baseline: RIBERA_CLARA_BASELINE,
  chips: RIBERA_CLARA_CHIPS,
  initialPlaced: RIBERA_INITIAL_PLACED,
};

function createRandomBudgetScenario(): BudgetScenario {
  const opening = 24000;
  const minBalance = 15000;
  const baseline: [number, number, number, number, number, number] = [
    -4000, -12000, 6000, 14000, 12000, -5000,
  ];
  const r1 = 10000 + Math.floor(Math.random() * 4) * 1000;
  const r2 = 12000 + Math.floor(Math.random() * 4) * 1000;
  const p1 = -(8000 + Math.floor(Math.random() * 3) * 1000);
  const p2 = -(9000 + Math.floor(Math.random() * 3) * 1000);
  const chips: BudgetChip[] = [
    { id: 'rnd-r1', label: `+€${(r1 / 1000).toFixed(0)}k Early OTA`, amount: r1, type: 'receipt' },
    { id: 'rnd-r2', label: `+€${(r2 / 1000).toFixed(0)}k Group Deposit`, amount: r2, type: 'receipt' },
    { id: 'rnd-p1', label: `-€${(Math.abs(p1) / 1000).toFixed(0)}k Supplier Inv`, amount: p1, type: 'payment' },
    { id: 'rnd-p2', label: `-€${(Math.abs(p2) / 1000).toFixed(0)}k Equipment Bill`, amount: p2, type: 'payment' },
  ];
  return {
    id: `rand-${Date.now()}`,
    label: 'Randomized Cash Puzzle',
    opening,
    minBalance,
    baseline,
    chips,
    initialPlaced: { 0: [], 1: ['rnd-p1'], 2: ['rnd-p2'], 3: [], 4: [], 5: [] },
  };
}

function formatK(val: number) {
  const k = Math.round(val / 100) / 10;
  const formatted = Number.isInteger(k) ? k.toFixed(0) : k.toFixed(1);
  return `${val < 0 ? `-€${Math.abs(Number(formatted))}` : `€${formatted}`}k`;
}

export const MiniGame3CashBudget: React.FC = () => {
  const { progress, earnCoinsAndXp, updateHighScore, playSound } = useGame();
  const [scenario, setScenario] = useState<BudgetScenario>(RIBERA_SCENARIO);
  const [placedChips, setPlacedChips] = useState<Record<number, string[]>>(
    RIBERA_SCENARIO.initialPlaced
  );
  const [selectedChipId, setSelectedChipId] = useState<string | null>(null);
  const [dragOverMonth, setDragOverMonth] = useState<number | null>(null);
  const [solvedThisRound, setSolvedThisRound] = useState(false);
  const [feedback, setFeedback] = useState<{
    tone: 'info' | 'success' | 'error';
    title: string;
    desc: string;
  } | null>(null);

  const placedIds = useMemo(() => Object.values(placedChips).flat(), [placedChips]);
  const availableChips = useMemo(
    () => scenario.chips.filter((c) => !placedIds.includes(c.id)),
    [scenario.chips, placedIds]
  );

  const balances = useMemo(() => {
    let running = scenario.opening;
    const out: number[] = [];
    for (let i = 0; i < 6; i++) {
      const chipSum = (placedChips[i] || []).reduce((sum, id) => {
        const chip = scenario.chips.find((c) => c.id === id);
        return sum + (chip ? chip.amount : 0);
      }, 0);
      running += scenario.baseline[i] + chipSum;
      out.push(running);
    }
    return out;
  }, [placedChips, scenario]);

  const hasDeficit = balances.some((b) => b < 0);
  const hasBelowMin = balances.some((b) => b < scenario.minBalance);

  const assignChipToMonth = (chipId: string, monthIdx: number) => {
    playSound('click');
    setPlacedChips((prev) => {
      const next: Record<number, string[]> = { 0: [], 1: [], 2: [], 3: [], 4: [], 5: [] };
      for (let i = 0; i < 6; i++) {
        next[i] = (prev[i] || []).filter((id) => id !== chipId);
      }
      next[monthIdx] = [...next[monthIdx], chipId];
      return next;
    });
    setSelectedChipId(null);
    setFeedback(null);
  };

  const removeChipFromMonth = (chipId: string, monthIdx: number) => {
    playSound('click');
    setPlacedChips((prev) => ({
      ...prev,
      [monthIdx]: (prev[monthIdx] || []).filter((id) => id !== chipId),
    }));
    setSelectedChipId(null);
    setFeedback(null);
  };

  const switchScenario = (nextScenario: BudgetScenario) => {
    playSound('click');
    setScenario(nextScenario);
    setPlacedChips(nextScenario.initialPlaced);
    setSelectedChipId(null);
    setSolvedThisRound(false);
    setFeedback(null);
  };

  const handleReset = () => {
    playSound('click');
    setPlacedChips(scenario.initialPlaced);
    setSelectedChipId(null);
    setSolvedThisRound(false);
    setFeedback(null);
  };

  const handleVerify = () => {
    const allPlaced = placedIds.length === scenario.chips.length;
    const allAboveMin = balances.every((b) => b >= scenario.minBalance);

    if (!allPlaced) {
      playSound('click');
      setFeedback({
        tone: 'info',
        title: 'Place All Chips First',
        desc: 'Assign every receipt and payment chip to a month before locking in.',
      });
    } else if (allAboveMin) {
      playSound('victory');
      if (!solvedThisRound) {
        setSolvedThisRound(true);
        earnCoinsAndXp(150, 50);
        const minBal = Math.min(...balances);
        if (minBal > progress.highScores.miniGame3BestBalance) {
          updateHighScore({ miniGame3BestBalance: minBal });
        }
      }
      setFeedback({
        tone: 'success',
        title: solvedThisRound
          ? 'Cash Budget Balanced!'
          : 'Cash Budget Balanced! +€150 & +50 XP',
        desc: 'Every month stays safely above the €15,000 minimum cash buffer!',
      });
    } else {
      playSound('wrong');
      setFeedback({
        tone: 'error',
        title: 'Shortfall vs €15,000 Minimum!',
        desc: 'Shift receipts earlier (e.g. April OTA settlement to March) or defer payments to May/June so every month stays ≥ €15,000.',
      });
    }
  };

  // Chart coordinates
  const maxVal = Math.max(66000, ...balances, scenario.minBalance + 5000);
  const minVal = Math.min(-5000, ...balances);
  const range = maxVal - minVal || 1;
  const xPositions = [42, 98, 154, 210, 266, 322];
  const topY = 18;
  const bottomY = 108;
  const chartHeight = bottomY - topY;
  const valToY = (v: number) => bottomY - ((v - minVal) / range) * chartHeight;
  const minLineY = valToY(scenario.minBalance);

  const pathD = balances
    .map((bal, idx) => `${idx === 0 ? 'M' : 'L'} ${xPositions[idx]} ${valToY(bal)}`)
    .join(' ');
  const areaD =
    balances
      .map((bal, idx) =>
        idx === 0
          ? `M ${xPositions[idx]} ${bottomY} L ${xPositions[idx]} ${valToY(bal)}`
          : `L ${xPositions[idx]} ${valToY(bal)}`
      )
      .join(' ') + ` L ${xPositions[xPositions.length - 1]} ${bottomY} Z`;

  return (
    <div className="flex flex-col w-full max-w-[560px] mx-auto px-4 pb-10 pt-2 gap-4">
      {/* Mode Switcher */}
      <div className="bg-surface-container-high p-1 rounded-xl grid grid-cols-2 gap-1">
        <button
          type="button"
          onClick={() => switchScenario(RIBERA_SCENARIO)}
          className={`py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${
            scenario.id === 'ribera-clara'
              ? 'bg-primary-container text-on-primary shadow-[0_2px_0_0_#164387]'
              : 'text-on-surface-variant'
          }`}
        >
          Round 1: Ribera Clara
        </button>
        <button
          type="button"
          onClick={() => switchScenario(createRandomBudgetScenario())}
          className={`py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${
            scenario.id !== 'ribera-clara'
              ? 'bg-secondary-container text-on-secondary-fixed shadow-[0_2px_0_0_#b8851b]'
              : 'text-on-surface-variant'
          }`}
        >
          Randomized Puzzle
        </button>
      </div>

      {/* Game HUD Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 bg-surface-container-lowest px-3 py-1.5 rounded-full shadow-[0_3px_0_0_#d9d6ff]">
            <span className="material-symbols-outlined icon-filled text-secondary-container text-lg">
              monetization_on
            </span>
            <span className="text-sm font-extrabold text-on-surface tabular-nums">
              €{progress.coins.toLocaleString()}
            </span>
          </div>
          <div className="flex items-center gap-1 bg-secondary-fixed px-3 py-1.5 rounded-full shadow-[0_3px_0_0_#f9bd39]">
            <span className="material-symbols-outlined icon-filled text-error text-lg">
              local_fire_department
            </span>
            <span className="text-sm font-extrabold text-on-secondary-fixed tabular-nums">
              {progress.streakDays}d
            </span>
          </div>
        </div>
        <div className="bg-primary-fixed px-3 py-1.5 rounded-full">
          <span className="text-xs font-extrabold text-on-primary-fixed">
            Opening €{scenario.opening.toLocaleString()}
          </span>
        </div>
      </div>

      {/* Mission Card */}
      <div className="bg-inverse-surface text-inverse-on-surface rounded-xl p-4 shadow-[0_4px_0_0_#161446] relative overflow-hidden">
        <div className="flex items-start justify-between gap-2 relative z-10">
          <div className="flex flex-col gap-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined icon-filled text-secondary-container text-base">
                account_balance_wallet
              </span>
              <span className="text-xs font-extrabold text-secondary-container uppercase tracking-wider">
                {scenario.label}
              </span>
            </div>
            <h2 className="text-xl font-bold text-inverse-on-surface">
              Keep Closing Cash ≥ €15,000
            </h2>
            <p className="text-sm font-semibold text-primary-fixed-dim">
              Tap a placed chip to return it to the tray, then move it to eliminate the March −€2,329 dip.
            </p>
          </div>
          <button
            type="button"
            aria-label="Reset Budget"
            onClick={handleReset}
            className="w-11 h-11 shrink-0 rounded-xl bg-primary-container text-on-primary flex items-center justify-center shadow-[0_3px_0_0_#001a42] active:translate-y-1 active:shadow-none transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-xl">restart_alt</span>
          </button>
        </div>
      </div>

      {/* Live Closing-Balance Line Chart */}
      <div className="bg-surface-container-lowest rounded-xl p-4 shadow-[0_5px_0_0_#d9d6ff] flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-primary text-lg">show_chart</span>
            <span className="text-sm font-extrabold text-on-surface">
              Closing Balance (Feb–Jul)
            </span>
          </div>

          {hasDeficit || hasBelowMin ? (
            <div className="flex items-center gap-1 bg-error-container text-on-error-container px-2.5 py-1 rounded-full">
              <span className="material-symbols-outlined icon-filled text-sm">warning</span>
              <span className="text-xs font-extrabold">
                {hasDeficit ? 'Negative Cash!' : 'Below €15k'}
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-1 bg-tertiary-fixed text-on-tertiary-fixed px-2.5 py-1 rounded-full">
              <span className="material-symbols-outlined icon-filled text-sm">verified</span>
              <span className="text-xs font-extrabold">Above €15k</span>
            </div>
          )}
        </div>

        <div className="w-full relative">
          <svg
            aria-label="Closing balance line chart"
            className="w-full h-32 overflow-visible"
            viewBox="0 0 360 130"
          >
            <line stroke="#e2dfff" strokeWidth="1.5" x1="24" x2="348" y1="108" y2="108" />
            <line
              stroke="#ba1a1a"
              strokeDasharray="4 4"
              strokeWidth="1.5"
              x1="24"
              x2="348"
              y1={minLineY}
              y2={minLineY}
            />
            <text
              fill="#ba1a1a"
              fontFamily="Nunito Sans"
              fontSize="9"
              fontWeight="800"
              x="24"
              y={minLineY - 5}
            >
              MIN €15k
            </text>
            <path d={areaD} fill="#1f5fbf" fillOpacity="0.10" />
            <path
              d={pathD}
              fill="none"
              stroke="#1f5fbf"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="3"
            />
            {balances.map((bal, idx) => {
              const x = xPositions[idx];
              const y = valToY(bal);
              const isLow = bal < scenario.minBalance;
              const pointColor = bal < 0 ? '#ba1a1a' : isLow ? '#fcbf3b' : '#00723b';
              return (
                <g key={MONTHS[idx]}>
                  <circle cx={x} cy={y} r="5" fill={pointColor} stroke="#ffffff" strokeWidth="2" />
                  <text
                    x={x}
                    y={y - 9}
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="800"
                    fontFamily="Nunito Sans"
                    fill={isLow ? '#ba1a1a' : '#161446'}
                  >
                    {formatK(bal)}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* 6 Monthly Columns (Feb to Jul) */}
      <div className="grid grid-cols-6 gap-1.5 w-full">
        {MONTHS.map((m, idx) => {
          const bal = balances[idx];
          const isNegative = bal < 0;
          const isBelowMin = bal < scenario.minBalance;
          const highlight = Boolean(selectedChipId) || dragOverMonth === idx;

          return (
            <div
              key={m}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOverMonth(idx);
              }}
              onDragLeave={() => setDragOverMonth(null)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOverMonth(null);
                const chipId = e.dataTransfer.getData('text/plain');
                if (chipId) assignChipToMonth(chipId, idx);
              }}
              onClick={() => {
                if (selectedChipId) assignChipToMonth(selectedChipId, idx);
              }}
              className={`flex flex-col items-center rounded-xl p-1.5 min-h-[124px] transition-all cursor-pointer ${
                highlight
                  ? 'bg-primary-fixed shadow-[0_3px_0_0_#1f5fbf]'
                  : 'bg-surface-container-lowest shadow-[0_3px_0_0_#d9d6ff]'
              }`}
            >
              <div className="flex items-center justify-between w-full px-0.5 mb-1">
                <span className="text-xs font-extrabold text-on-surface">{m}</span>
                {isNegative && (
                  <span className="material-symbols-outlined icon-filled text-error text-xs">
                    warning
                  </span>
                )}
              </div>

              <div className="flex flex-col gap-1 w-full flex-1">
                {(placedChips[idx] || []).map((chipId) => {
                  const chip = scenario.chips.find((c) => c.id === chipId);
                  if (!chip) return null;
                  const isReceipt = chip.type === 'receipt';
                  return (
                    <button
                      key={chipId}
                      type="button"
                      title={`${chip.label} (Tap to remove)`}
                      onClick={(e) => {
                        e.stopPropagation();
                        removeChipFromMonth(chipId, idx);
                      }}
                      className={`w-full rounded-lg px-1 py-1 text-center text-[11px] font-extrabold leading-tight truncate active:scale-95 transition-transform cursor-pointer tabular-nums ${
                        isReceipt
                          ? 'bg-tertiary-container text-on-tertiary-container'
                          : 'bg-error-container text-on-error-container'
                      }`}
                    >
                      {chip.amount > 0 ? `+${formatK(chip.amount)}` : formatK(chip.amount)}
                    </button>
                  );
                })}
              </div>

              <div
                className={`mt-1 px-1 py-0.5 rounded-md w-full text-center text-[10px] font-extrabold tabular-nums ${
                  isBelowMin
                    ? 'bg-error-container text-on-error-container'
                    : 'bg-surface-container text-on-surface'
                }`}
              >
                {bal < 0
                  ? `-€${Math.abs(bal).toLocaleString()}`
                  : `€${bal.toLocaleString()}`}
              </div>
            </div>
          );
        })}
      </div>

      {/* Draggable / Tappable Chip Tray */}
      <div className="bg-surface-container rounded-xl p-4 flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className="text-sm font-extrabold text-on-surface">Cash Flow Chips</span>
          <span className="text-xs font-extrabold text-on-surface-variant">
            {availableChips.length === 0
              ? 'Tap any month chip to move it'
              : selectedChipId
              ? 'Now tap a month column above'
              : 'Tap or drag to a month'}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {availableChips.length === 0 ? (
            <span className="text-sm font-semibold text-on-surface-variant">
              All chips placed! Tap any placed chip in a month above to return it here and reschedule.
            </span>
          ) : (
            availableChips.map((chip) => {
              const isReceipt = chip.type === 'receipt';
              const isSelected = selectedChipId === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  draggable
                  onDragStart={(e) => {
                    e.dataTransfer.setData('text/plain', chip.id);
                    setSelectedChipId(chip.id);
                  }}
                  onClick={() => {
                    playSound('click');
                    setSelectedChipId((curr) => (curr === chip.id ? null : chip.id));
                  }}
                  className={`px-3 py-2 rounded-xl text-sm font-extrabold transition-all flex items-center gap-1.5 min-h-[44px] cursor-pointer ${
                    isReceipt
                      ? 'bg-tertiary-container text-on-tertiary-container shadow-[0_3px_0_0_#005229]'
                      : 'bg-error-container text-on-error-container shadow-[0_3px_0_0_#ba1a1a]'
                  } ${
                    isSelected
                      ? 'scale-105 brightness-110 ring-2 ring-primary-container'
                      : 'active:translate-y-0.5 active:shadow-none'
                  }`}
                >
                  <span className="material-symbols-outlined text-base">
                    {isReceipt ? 'add_circle' : 'remove_circle'}
                  </span>
                  <span>{chip.label}</span>
                </button>
              );
            })
          )}
        </div>
      </div>

      <button
        type="button"
        onClick={handleVerify}
        className="w-full min-h-[52px] rounded-xl bg-primary-container text-on-primary text-base font-extrabold shadow-[0_4px_0_0_#001a42] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer"
      >
        <span className="material-symbols-outlined icon-filled text-xl">check_circle</span>
        <span>Lock In Cash Budget</span>
      </button>

      {feedback && (
        <div
          className={`rounded-xl p-4 flex items-center gap-2.5 ${
            feedback.tone === 'success'
              ? 'bg-tertiary-fixed text-on-tertiary-fixed'
              : feedback.tone === 'error'
              ? 'bg-error-container text-on-error-container'
              : 'bg-secondary-fixed text-on-secondary-fixed'
          }`}
        >
          <span className="material-symbols-outlined icon-filled text-2xl shrink-0">
            {feedback.tone === 'success'
              ? 'celebration'
              : feedback.tone === 'error'
              ? 'warning'
              : 'info'}
          </span>
          <div className="flex flex-col min-w-0">
            <span className="text-base font-extrabold">{feedback.title}</span>
            <span className="text-sm font-semibold">{feedback.desc}</span>
          </div>
        </div>
      )}
    </div>
  );
};
