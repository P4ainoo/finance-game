import React, { useEffect, useState } from 'react';
import { STITCH_IMAGES, pickBossQuestions } from '../data/gameData';
import { CourseQuestion, config } from '../data/questions';
import { useGame } from '../context/GameContext';
import { GameImage } from '../components/GameImage';

const BOSS_QUESTION_COUNT = config.rules.bossQuestions; // 15
const SECONDS_PER_Q = config.rules.bossSecondsPerQuestion; // 20
const MAX_BOSS_HP = BOSS_QUESTION_COUNT * 100; // 1500

function parseNumericInput(raw: string): number {
  const cleaned = raw.replace(/\s+/g, '').replace(/[€%]/g, '');
  if (!cleaned) return NaN;
  const normalized = /^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(cleaned)
    ? cleaned.replace(/,/g, '')
    : cleaned.replace(',', '.');
  return Number(normalized);
}

export const BossFightScreen: React.FC = () => {
  const {
    progress,
    isBossUnlocked,
    applyCorrectAnswer,
    applyWrongAnswer,
    earnCoinsAndXp,
    takeRescueLoan,
    restoreHearts,
    markBossDefeated,
    consumeHintItem,
    openSlideSupport,
    openFormulaSheet,
    slideSupportTarget,
    formulaModalOpen,
    goToTab,
    playSound,
  } = useGame();

  const [bossQuestions, setBossQuestions] = useState<CourseQuestion[]>(() =>
    pickBossQuestions(BOSS_QUESTION_COUNT)
  );
  const [currentQIdx, setCurrentQIdx] = useState(0);
  const [bossHP, setBossHP] = useState(MAX_BOSS_HP);
  const [lives, setLives] = useState(config.rules.lives);
  const [timeLeft, setTimeLeft] = useState(SECONDS_PER_Q);
  const [numericVal, setNumericVal] = useState('');
  const [feedbackState, setFeedbackState] = useState<{
    correct: boolean;
    timedOut?: boolean;
    coinsDelta: number;
    mistakeNote?: string | null;
    blockedByShield?: boolean;
  } | null>(null);
  const [bossTaunt, setBossTaunt] = useState(
    '“Survive 15 questions across all 6 topics—20 seconds each!”'
  );
  const [endState, setEndState] = useState<'playing' | 'won' | 'lost' | 'bankrupt'>('playing');
  const [showHintCard, setShowHintCard] = useState(false);
  const [eliminatedMcqIndices, setEliminatedMcqIndices] = useState<number[]>([]);
  const [hintNotice, setHintNotice] = useState<string | null>(null);

  const q = bossQuestions[currentQIdx];
  const modalPaused = slideSupportTarget !== null || formulaModalOpen;

  useEffect(() => {
    if (!isBossUnlocked || endState !== 'playing' || feedbackState !== null || modalPaused) return;
    const id = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          handleTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isBossUnlocked, currentQIdx, endState, feedbackState, modalPaused]);

  if (!isBossUnlocked) {
    return (
      <div className="max-w-lg mx-auto w-full px-4 py-10 flex flex-col items-center text-center gap-4">
        <div className="w-28 h-28 rounded-3xl overflow-hidden relative shadow-[0_6px_0_0_#c2c6d4]">
          <GameImage
            src={STITCH_IMAGES.bossAuditorPortrait}
            alt="The Auditor"
            className="w-full h-full object-cover grayscale opacity-55"
            fallbackIcon="lock"
          />
          <div className="absolute inset-0 bg-inverse-surface/35 flex items-center justify-center">
            <span className="material-symbols-outlined text-4xl text-white">lock</span>
          </div>
        </div>
        <h2 className="font-display text-2xl font-bold text-on-surface">The Auditor is Locked</h2>
        <p className="text-sm font-semibold text-on-surface-variant">
          Clear all 6 Córdoba districts in Campaign Mode (or enable Demo Unlock in Settings).
        </p>
        <button
          type="button"
          onClick={() => goToTab('map')}
          className="w-full max-w-xs min-h-[50px] rounded-2xl bg-primary-container text-on-primary font-extrabold shadow-[0_4px_0_0_#164387] cursor-pointer"
        >
          Back to Map
        </button>
      </div>
    );
  }

  const handleTimeout = () => {
    if (feedbackState || endState !== 'playing') return;
    playSound('wrong');
    const wrongOutcome = applyWrongAnswer(false);
    const nextLives = wrongOutcome.blockedByShield ? lives : Math.max(0, lives - 1);
    setLives(nextLives);
    setBossTaunt('“Time up! -€150 overdue penalty!”');
    setFeedbackState({
      correct: false,
      timedOut: true,
      coinsDelta: wrongOutcome.coinsDelta,
      blockedByShield: wrongOutcome.blockedByShield,
    });
  };

  const evaluateAnswer = (isCorrect: boolean, mistakeNote: string | null = null) => {
    if (feedbackState || endState !== 'playing') return;
    if (isCorrect) {
      playSound('correct');
      const outcome = applyCorrectAnswer(false);
      setBossHP((hp) => Math.max(0, hp - 100));
      setBossTaunt('“Direct hit to my ledger!”');
      setFeedbackState({
        correct: true,
        coinsDelta: outcome.coinsDelta,
      });
    } else {
      playSound('wrong');
      const wrongOutcome = applyWrongAnswer(false);
      if (!wrongOutcome.blockedByShield) {
        setLives((l) => Math.max(0, l - 1));
      }
      setBossTaunt('“Payment falls due! -€150!”');
      setFeedbackState({
        correct: false,
        coinsDelta: wrongOutcome.coinsDelta,
        mistakeNote,
        blockedByShield: wrongOutcome.blockedByShield,
      });
    }
  };

  const handleNextAfterFeedback = () => {
    playSound('click');

    if (progress.coins <= config.rules.insolvencyAt) {
      setEndState('bankrupt');
      return;
    }

    if (lives <= 0) {
      setEndState('lost');
      return;
    }

    if (currentQIdx + 1 >= bossQuestions.length || bossHP <= 0) {
      earnCoinsAndXp(500, 150);
      markBossDefeated();
      playSound('victory');
      setEndState('won');
      return;
    }

    setCurrentQIdx((i) => i + 1);
    setTimeLeft(SECONDS_PER_Q);
    setNumericVal('');
    setShowHintCard(false);
    setEliminatedMcqIndices([]);
    setHintNotice(null);
    setFeedbackState(null);
  };

  const handleUseBossHint = () => {
    if (!q || showHintCard || feedbackState || endState !== 'playing') return;
    const res = consumeHintItem(false);
    if (!res.ok) {
      setHintNotice('Need €50 or a Banker Hint from the Shop!');
      setTimeout(() => setHintNotice(null), 2200);
      return;
    }
    playSound('coin');
    setShowHintCard(true);
    if (q.type === 'mcq') {
      const wrong = q.options
        .map((_, idx) => idx)
        .filter((idx) => idx !== q.answerIndex)
        .slice(0, 2);
      setEliminatedMcqIndices(wrong);
    }
  };

  const handleRestart = () => {
    playSound('click');
    if (progress.hearts <= 0) {
      restoreHearts();
    }
    setBossQuestions(pickBossQuestions(BOSS_QUESTION_COUNT));
    setCurrentQIdx(0);
    setBossHP(MAX_BOSS_HP);
    setLives(config.rules.lives);
    setTimeLeft(SECONDS_PER_Q);
    setNumericVal('');
    setShowHintCard(false);
    setEliminatedMcqIndices([]);
    setHintNotice(null);
    setFeedbackState(null);
    setBossTaunt('“Survive 15 questions across all 6 topics—20 seconds each!”');
    setEndState('playing');
  };

  const handleTakeRescueLoan = () => {
    playSound('coin');
    takeRescueLoan();
    handleRestart();
  };

  const formatCorrectDisplay = (item: CourseQuestion): string => {
    if (item.type === 'mcq') return item.answerText;
    if (item.type === 'truefalse') return item.answer ? 'True' : 'False';
    if (item.unit === '€') {
      return `${item.answer < 0 ? '-' : ''}€${Math.abs(item.answer).toLocaleString('en-US')}`;
    }
    return `${item.answer}${item.unit ? ` ${item.unit}` : ''}`;
  };

  const ringOffset = 125.6 * (1 - timeLeft / SECONDS_PER_Q);
  const letters = ['A', 'B', 'C', 'D'];

  return (
    <div className="max-w-3xl mx-auto w-full px-4 pb-12 pt-3 flex flex-col gap-4">
      {/* Cute Boss Arena Banner */}
      <div className="w-full rounded-3xl bg-inverse-surface text-inverse-on-surface p-4 sm:p-5 shadow-[0_6px_0_0_#161446] flex flex-col gap-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full">
            {Array.from({ length: config.rules.lives }).map((_, idx) => (
              <span
                key={idx}
                className={`material-symbols-outlined text-lg ${
                  idx < lives ? 'icon-filled text-error-container' : 'text-white/25'
                }`}
              >
                favorite
              </span>
            ))}
          </div>

          <span className="bg-error-container text-on-error-container px-3 py-1 rounded-full text-xs font-black tracking-wide">
            Q{currentQIdx + 1}/{bossQuestions.length} · €{progress.coins.toLocaleString()}
          </span>

          <div className="relative w-12 h-12 flex items-center justify-center shrink-0">
            <svg className="w-12 h-12 -rotate-90" viewBox="0 0 48 48">
              <circle
                className="text-white/15"
                cx="24"
                cy="24"
                fill="none"
                r="20"
                stroke="currentColor"
                strokeWidth="4"
              />
              <circle
                className="text-secondary-container transition-all duration-1000 ease-linear"
                cx="24"
                cy="24"
                fill="none"
                r="20"
                stroke="currentColor"
                strokeDasharray="125.6"
                strokeDashoffset={ringOffset}
                strokeLinecap="round"
                strokeWidth="4"
              />
            </svg>
            <span className="absolute text-sm font-black text-secondary-container tabular-nums">
              {timeLeft}
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl overflow-hidden shadow-lg bg-white/10 shrink-0 ring-2 ring-secondary-container">
            <GameImage
              src={STITCH_IMAGES.bossAuditorPortrait}
              alt="The Auditor"
              className="w-full h-full object-cover"
              fallbackIcon="gavel"
            />
          </div>

          <div className="flex-1 w-full flex flex-col gap-2 text-center sm:text-left">
            <div className="flex items-center justify-between gap-2">
              <span className="font-display text-lg font-bold text-secondary-fixed">
                The Auditor
              </span>
              <span className="text-xs font-extrabold text-white/80 tabular-nums">
                HP {bossHP} / {MAX_BOSS_HP}
              </span>
            </div>
            <div className="w-full h-3.5 bg-white/15 rounded-full overflow-hidden">
              <div
                className="h-full bg-error rounded-full transition-all duration-500 ease-out"
                style={{ width: `${(bossHP / MAX_BOSS_HP) * 100}%` }}
              />
            </div>
            <p className="text-xs sm:text-sm font-semibold text-white/90 italic">{bossTaunt}</p>
          </div>
        </div>
      </div>

      {endState === 'playing' && q ? (
        <>
          <div className="w-full rounded-3xl bg-surface-container-lowest text-on-surface p-5 shadow-[0_5px_0_0_#e5ddcc] flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-black text-primary uppercase tracking-wide">
                Topic {q.topic} · {q.district}
              </span>
              <span className="text-xs font-extrabold text-secondary flex items-center gap-1">
                <span className="material-symbols-outlined icon-filled text-base">bolt</span>
                100 DMG
              </span>
            </div>
            <p className="text-sm sm:text-base font-semibold text-on-surface-variant leading-relaxed">
              {q.scenario}
            </p>
            <h2 className="font-display text-lg sm:text-xl font-bold text-on-surface">{q.question}</h2>
          </div>

          {!feedbackState ? (
            <>
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={handleUseBossHint}
                    disabled={showHintCard}
                    className="min-h-[42px] px-3.5 py-2 rounded-2xl bg-secondary-fixed text-on-secondary-fixed text-xs font-extrabold shadow-[0_3px_0_0_#b8851b] active:translate-y-0.5 active:shadow-none transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-65"
                  >
                    <span className="material-symbols-outlined icon-filled text-[18px] text-secondary">
                      lightbulb
                    </span>
                    <span>
                      {showHintCard
                        ? 'Hint Revealed'
                        : (progress.ownedItems.hint || 0) > 0
                        ? `Banker Hint (Owned: ${progress.ownedItems.hint})`
                        : 'Banker Hint (-€50)'}
                    </span>
                  </button>
                  <span className="text-xs font-bold text-on-surface-variant">
                    {modalPaused ? 'Timer paused (slide open)' : q.source}
                  </span>
                </div>

                {hintNotice && (
                  <div className="rounded-xl bg-error-container text-on-error-container px-3 py-2 text-xs font-extrabold">
                    {hintNotice}
                  </div>
                )}

                {showHintCard && (
                  <div className="bg-secondary-fixed/55 border border-secondary/35 p-3.5 rounded-2xl text-on-surface flex flex-col gap-2.5">
                    <div className="flex items-center gap-2.5">
                      <GameImage
                        src={STITCH_IMAGES.donEuroHero}
                        alt="Don Euro"
                        className="w-8 h-8 rounded-full object-cover shrink-0"
                        fallbackIcon="savings"
                      />
                      <div className="flex-1 flex items-center justify-between gap-2 min-w-0">
                        <span className="text-xs font-extrabold text-secondary">Don Euro Hint</span>
                        <span className="text-[11px] font-bold text-on-surface-variant truncate">
                          {q.source}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm font-semibold">{q.hint}</p>
                    <div className="pt-2 border-t border-secondary/20 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          playSound('click');
                          openSlideSupport({
                            questionId: q.id,
                            topic: q.topic,
                            source: q.source,
                            formula: q.formula,
                          });
                        }}
                        className="flex-1 min-w-[160px] min-h-[38px] px-3 py-1.5 rounded-xl bg-primary-container text-on-primary text-xs font-extrabold shadow-[0_3px_0_0_#164387] active:translate-y-0.5 active:shadow-none transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[16px]">slideshow</span>
                        <span>Course Slide Support (Pauses Timer)</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          playSound('click');
                          openFormulaSheet(q.topic);
                        }}
                        className="min-h-[38px] px-3 py-1.5 rounded-xl bg-surface-container-lowest text-primary text-xs font-extrabold shadow-[0_3px_0_0_#e5ddcc] active:translate-y-0.5 active:shadow-none transition-all flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-[16px]">menu_book</span>
                        <span>Topic {q.topic} Formulas</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {q.type === 'mcq' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                  {q.options.map((optText, idx) => {
                    const isEliminated = eliminatedMcqIndices.includes(idx);
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={isEliminated}
                        onClick={() => evaluateAnswer(idx === q.answerIndex)}
                        className={`w-full min-h-[72px] rounded-2xl p-4 transition-all flex flex-col items-start justify-between gap-1 text-left ${
                          isEliminated
                            ? 'opacity-35 bg-surface-container-high text-on-surface-variant line-through cursor-not-allowed shadow-none'
                            : 'bg-inverse-surface text-inverse-on-surface shadow-[0_4px_0_0_#161446] active:translate-y-1 active:shadow-sm cursor-pointer'
                        }`}
                      >
                        <span className="w-6 h-6 rounded-lg bg-white/15 text-secondary-container text-xs font-extrabold flex items-center justify-center">
                          {letters[idx] || idx + 1}
                        </span>
                        <span className="text-sm sm:text-base font-extrabold">{optText}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {q.type === 'truefalse' && (
                <div className="grid grid-cols-2 gap-3 w-full">
                  {[
                    { val: true, label: 'TRUE' },
                    { val: false, label: 'FALSE' },
                  ].map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => evaluateAnswer(item.val === q.answer)}
                      className="min-h-[76px] rounded-2xl p-4 bg-inverse-surface text-inverse-on-surface shadow-[0_4px_0_0_#161446] active:translate-y-1 transition-all font-black text-lg cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}

              {q.type === 'numeric' && (
                <div className="bg-surface-container-lowest rounded-2xl p-4 shadow-[0_4px_0_0_#e5ddcc] flex flex-col gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setNumericVal((v) => (v.startsWith('-') ? v.slice(1) : `-${v}`))
                      }
                      className="w-12 h-12 rounded-xl bg-surface-container text-primary font-black text-lg cursor-pointer"
                    >
                      ±
                    </button>
                    <input
                      type="text"
                      inputMode="decimal"
                      value={numericVal}
                      onChange={(e) => setNumericVal(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          const parsed = parseNumericInput(numericVal);
                          if (!numericVal.trim() || Number.isNaN(parsed)) return;
                          const ok = Math.abs(parsed - q.answer) <= q.tolerance;
                          const hit =
                            !ok && q.commonMistakes
                              ? q.commonMistakes.find(
                                  (m) => Math.abs(parsed - m.value) <= Math.max(q.tolerance, 0.05)
                                )?.feedback || null
                              : null;
                          evaluateAnswer(ok, hit);
                        }
                      }}
                      placeholder={`Enter number (${q.unit || 'exact'})`}
                      className="flex-1 min-w-0 h-12 px-4 rounded-xl bg-surface-container-low text-lg font-black text-on-surface tabular-nums border-2 border-outline-variant/40 focus:border-primary outline-none"
                    />
                    {q.unit && (
                      <span className="h-12 px-3 rounded-xl bg-primary-fixed text-on-primary-fixed font-black text-sm flex items-center">
                        {q.unit}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const parsed = parseNumericInput(numericVal);
                      if (!numericVal.trim() || Number.isNaN(parsed)) return;
                      const ok = Math.abs(parsed - q.answer) <= q.tolerance;
                      const hit =
                        !ok && q.commonMistakes
                          ? q.commonMistakes.find(
                              (m) => Math.abs(parsed - m.value) <= Math.max(q.tolerance, 0.05)
                            )?.feedback || null
                          : null;
                      evaluateAnswer(ok, hit);
                    }}
                    className="w-full min-h-[48px] rounded-xl bg-primary-container text-on-primary font-extrabold shadow-[0_4px_0_0_#164387] cursor-pointer"
                  >
                    Submit Figure
                  </button>
                </div>
              )}
            </>
          ) : (
            <div
              className={`rounded-3xl p-5 shadow-lg flex flex-col gap-3 ${
                feedbackState.correct
                  ? 'bg-tertiary-fixed text-on-tertiary-fixed'
                  : 'bg-error-container text-on-error-container animate-shake'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-lg font-black uppercase">
                  {feedbackState.correct
                    ? `PAID! +€${feedbackState.coinsDelta}`
                    : feedbackState.blockedByShield
                    ? 'Shield Blocked Penalty!'
                    : feedbackState.timedOut
                    ? 'Time Up (-€150)'
                    : 'Payment Falls Due (-€150)'}
                </span>
                <span className="text-xs font-extrabold">{q.source}</span>
              </div>
              {feedbackState.mistakeNote && (
                <p className="text-sm font-extrabold">{feedbackState.mistakeNote}</p>
              )}
              <p className="text-sm font-bold">
                Answer: <strong>{formatCorrectDisplay(q)}</strong>
              </p>
              {q.formula && (
                <p className="text-xs font-extrabold bg-surface-container-lowest/85 text-primary px-3 py-2 rounded-xl">
                  {q.formula}
                </p>
              )}
              <p className="text-sm font-semibold">{q.explanation}</p>
              <button
                type="button"
                onClick={handleNextAfterFeedback}
                className="w-full min-h-[50px] rounded-2xl bg-inverse-surface text-inverse-on-surface font-black shadow-[0_4px_0_0_#161446] cursor-pointer"
              >
                {progress.coins <= 0
                  ? 'Treasury Insolvent'
                  : lives <= 0
                  ? 'View Audit Result'
                  : currentQIdx + 1 < bossQuestions.length
                  ? 'Next Boss Question'
                  : 'Finish Boss Audit'}
              </button>
            </div>
          )}
        </>
      ) : endState === 'bankrupt' ? (
        <div className="w-full rounded-3xl bg-surface-container-lowest text-on-surface p-6 shadow-[0_6px_0_0_#e5ddcc] flex flex-col items-center text-center gap-4">
          <div className="w-20 h-20 rounded-full overflow-hidden shadow-md">
            <GameImage
              src={STITCH_IMAGES.bossAuditorPortrait}
              alt="The Auditor"
              className="w-full h-full object-cover"
              fallbackIcon="money_off"
            />
          </div>
          <div>
            <h2 className="font-display text-2xl font-bold text-error">
              €0 Cash — Audit Bankruptcy!
            </h2>
            <p className="text-sm font-semibold text-on-surface-variant mt-1">
              Take a €500 Rescue Loan to continue (keeps completed districts, patios, XP &amp; other
              badges).
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full">
            <button
              type="button"
              onClick={handleTakeRescueLoan}
              className="flex-1 min-h-[50px] rounded-2xl bg-secondary-container text-on-secondary-fixed font-extrabold shadow-[0_4px_0_0_#b8851b] cursor-pointer"
            >
              Take €500 Rescue Loan
            </button>
            <button
              type="button"
              onClick={() => goToTab('map')}
              className="flex-1 min-h-[50px] rounded-2xl bg-surface-container-low text-on-surface font-extrabold shadow-[0_4px_0_0_#e5ddcc] cursor-pointer"
            >
              Back to Map
            </button>
          </div>
        </div>
      ) : (
        <div className="w-full rounded-3xl bg-surface-container-lowest text-on-surface p-6 shadow-[0_6px_0_0_#e5ddcc] flex flex-col items-center text-center gap-4">
          <div className="w-24 h-24 rounded-full overflow-hidden shadow-md">
            <GameImage
              src={
                endState === 'won'
                  ? STITCH_IMAGES.donEuroCelebrating
                  : STITCH_IMAGES.bossAuditorPortrait
              }
              alt={endState === 'won' ? 'Victory Don Euro' : 'The Auditor'}
              className="w-full h-full object-cover"
              fallbackIcon={endState === 'won' ? 'emoji_events' : 'gavel'}
            />
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-on-surface">
              {endState === 'won' ? 'VICTORY! Audit Passed!' : 'Audit Failed — 3 Lives Lost'}
            </h2>
            <p className="text-sm font-semibold text-on-surface-variant mt-1">
              {endState === 'won'
                ? 'You cleared all 15 questions, earned +€500 Boss Bounty & Auditor Vanquished!'
                : 'Regroup and challenge The Auditor again!'}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full">
            <button
              type="button"
              onClick={handleRestart}
              className="flex-1 min-h-[50px] rounded-2xl bg-primary-container text-on-primary font-extrabold shadow-[0_4px_0_0_#164387] active:translate-y-1 transition-all cursor-pointer"
            >
              Challenge Again
            </button>
            <button
              type="button"
              onClick={() => {
                if (progress.hearts <= 0) restoreHearts();
                goToTab('map');
              }}
              className="flex-1 min-h-[50px] rounded-2xl bg-surface-container-low text-on-surface font-extrabold shadow-[0_4px_0_0_#e5ddcc] active:translate-y-1 transition-all cursor-pointer"
            >
              Back to Map
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
