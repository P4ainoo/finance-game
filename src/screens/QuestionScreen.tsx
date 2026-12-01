import React, { useMemo, useState } from 'react';
import {
  CAMPAIGN_NODES,
  STITCH_IMAGES,
  getTopicMeta,
  pickDistrictQuestions,
} from '../data/gameData';
import { CourseQuestion, config } from '../data/questions';
import { useGame, computeStarsFromAccuracy } from '../context/GameContext';
import { GameImage } from '../components/GameImage';
import { BloomingPotSvg } from '../components/SvgIllustrations';

type ViewPhase = 'question' | 'correct' | 'wrong' | 'round-failed' | 'bankrupt' | 'summary';

function parseNumericInput(raw: string): number {
  const cleaned = raw.replace(/\s+/g, '').replace(/[€%]/g, '');
  if (!cleaned) return NaN;
  const normalized = /^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(cleaned)
    ? cleaned.replace(/,/g, '')
    : cleaned.replace(',', '.');
  return Number(normalized);
}

export const QuestionScreen: React.FC<{ nodeId: string }> = ({ nodeId }) => {
  const {
    progress,
    canEnterDistrict,
    toggleFreePracticeMode,
    goToTab,
    applyCorrectAnswer,
    applyWrongAnswer,
    takeRescueLoan,
    restoreHearts,
    completeDistrictRun,
    consumeHintItem,
    openFormulaSheet,
    openSlideSupport,
    playSound,
  } = useGame();

  const node = CAMPAIGN_NODES.find((n) => n.id === nodeId && !n.isBoss) || CAMPAIGN_NODES[0];
  const isPractice = progress.freePracticeMode && !progress.demoUnlock;
  const topicMeta = getTopicMeta(node.topicId);

  const [sessionQuestions, setSessionQuestions] = useState<CourseQuestion[]>(() =>
    pickDistrictQuestions(node.topicId, config.rules.questionsPerLevel)
  );
  const [qIndex, setQIndex] = useState(0);
  const currentQ = sessionQuestions[qIndex] || sessionQuestions[0];

  const [phase, setPhase] = useState<ViewPhase>('question');
  const [selectedMcqIdx, setSelectedMcqIdx] = useState<number | null>(null);
  const [selectedBool, setSelectedBool] = useState<boolean | null>(null);
  const [numericValue, setNumericValue] = useState<string>('');
  const [eliminatedMcqIndices, setEliminatedMcqIndices] = useState<number[]>([]);
  const [showHintCard, setShowHintCard] = useState(false);
  const [showFormulaInline, setShowFormulaInline] = useState(false);
  const [selectionNotice, setSelectionNotice] = useState<string | null>(null);

  const [correctCount, setCorrectCount] = useState(0);
  const [earnedSessionCoins, setEarnedSessionCoins] = useState(0);
  const [earnedSessionXp, setEarnedSessionXp] = useState(0);
  const [lastCoinsDelta, setLastCoinsDelta] = useState(0);
  const [lastXpDelta, setLastXpDelta] = useState(0);
  const [shieldBlocked, setShieldBlocked] = useState(false);
  const [targetedMistakeFeedback, setTargetedMistakeFeedback] = useState<string | null>(null);
  const [lastSubmittedDisplay, setLastSubmittedDisplay] = useState<string>('');
  const [roundResultStars, setRoundResultStars] = useState(0);

  const [practiceCash, setPracticeCash] = useState(config.rules.startingCash);
  const [practiceLives, setPracticeLives] = useState(config.rules.lives);
  const [practiceStreak, setPracticeStreak] = useState(0);

  const displayedCash = isPractice ? practiceCash : progress.coins;
  const displayedLives = isPractice ? practiceLives : progress.hearts;
  const displayedMaxLives = isPractice ? config.rules.lives : progress.maxHearts;
  const displayedStreak = isPractice ? practiceStreak : progress.answerStreak;

  const canEnter = canEnterDistrict(node.id);

  const nextRewardPreview = useMemo(() => {
    const s = Math.min(config.rules.maxStreakLevel, displayedStreak);
    return config.rules.correct + s * config.rules.streakBonusPerLevel;
  }, [displayedStreak]);

  if (!canEnter) {
    return (
      <div className="max-w-lg mx-auto w-full px-4 py-10 flex flex-col items-center text-center gap-4">
        <div className="w-24 h-24 rounded-3xl overflow-hidden shadow-[0_5px_0_0_#e5ddcc] relative">
          <GameImage
            src={node.imageUrl}
            alt={node.name}
            className="w-full h-full object-cover grayscale opacity-50"
            fallbackIcon="lock"
          />
          <div className="absolute inset-0 flex items-center justify-center bg-inverse-surface/40">
            <span className="material-symbols-outlined text-4xl text-white">lock</span>
          </div>
        </div>
        <h2 className="font-display text-2xl font-bold text-on-surface">{node.name} is Locked</h2>
        <p className="text-sm font-semibold text-on-surface-variant">
          Score 1★ on Topic {node.topicId - 1} in Campaign Mode, or switch to Free-Practice.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 w-full">
          <button
            type="button"
            onClick={() => goToTab('map')}
            className="flex-1 min-h-[48px] rounded-xl bg-primary-container text-on-primary font-extrabold shadow-[0_4px_0_0_#164387] cursor-pointer"
          >
            Back to Map
          </button>
          <button
            type="button"
            onClick={() => {
              playSound('click');
              toggleFreePracticeMode();
            }}
            className="flex-1 min-h-[48px] rounded-xl bg-secondary-container text-on-secondary-fixed font-extrabold shadow-[0_4px_0_0_#b8851b] cursor-pointer"
          >
            Enable Free-Practice
          </button>
        </div>
      </div>
    );
  }

  const resetQuestionInputs = () => {
    setSelectedMcqIdx(null);
    setSelectedBool(null);
    setNumericValue('');
    setEliminatedMcqIndices([]);
    setShowHintCard(false);
    setShowFormulaInline(false);
    setSelectionNotice(null);
    setShieldBlocked(false);
    setTargetedMistakeFeedback(null);
    setLastSubmittedDisplay('');
  };

  const handleRestartRound = () => {
    playSound('click');
    if (!isPractice && progress.hearts <= 0) {
      restoreHearts();
    }
    setSessionQuestions(pickDistrictQuestions(node.topicId, config.rules.questionsPerLevel));
    setQIndex(0);
    setCorrectCount(0);
    setEarnedSessionCoins(0);
    setEarnedSessionXp(0);
    setPracticeLives(config.rules.lives);
    setPracticeStreak(0);
    resetQuestionInputs();
    setPhase('question');
  };

  const handleTakeLoan = () => {
    playSound('coin');
    if (isPractice) {
      setPracticeCash(config.rules.restartWithLoan);
      setPracticeLives(config.rules.lives);
      setPracticeStreak(0);
    } else {
      takeRescueLoan();
    }
    handleRestartRound();
  };

  const handleUseHint = () => {
    if (showHintCard) return;
    if (isPractice) {
      if (practiceCash < Math.abs(config.rules.hint)) {
        setSelectionNotice('Practice cash below €50 for a hint!');
        setTimeout(() => setSelectionNotice(null), 2200);
        return;
      }
      setPracticeCash((c) => Math.max(0, c - Math.abs(config.rules.hint)));
    } else {
      const res = consumeHintItem(false);
      if (!res.ok) {
        setSelectionNotice('Need €50 or a Banker Hint from the Shop!');
        setTimeout(() => setSelectionNotice(null), 2400);
        return;
      }
    }

    playSound('coin');
    setShowHintCard(true);

    if (currentQ.type === 'mcq') {
      const wrongIndices = currentQ.options
        .map((_, idx) => idx)
        .filter((idx) => idx !== currentQ.answerIndex)
        .slice(0, 2);
      setEliminatedMcqIndices(wrongIndices);
      if (selectedMcqIdx !== null && wrongIndices.includes(selectedMcqIdx)) {
        setSelectedMcqIdx(null);
      }
    }
  };

  const handleConfirm = () => {
    if (!currentQ) return;

    let isCorrect = false;
    let submittedStr = '';
    let matchedMistake: string | null = null;

    if (currentQ.type === 'mcq') {
      if (selectedMcqIdx === null) {
        playSound('wrong');
        setSelectionNotice('Select one of the 4 options first!');
        setTimeout(() => setSelectionNotice(null), 2000);
        return;
      }
      isCorrect = selectedMcqIdx === currentQ.answerIndex;
      submittedStr = currentQ.options[selectedMcqIdx];
    } else if (currentQ.type === 'truefalse') {
      if (selectedBool === null) {
        playSound('wrong');
        setSelectionNotice('Choose True or False first!');
        setTimeout(() => setSelectionNotice(null), 2000);
        return;
      }
      isCorrect = selectedBool === currentQ.answer;
      submittedStr = selectedBool ? 'True' : 'False';
    } else {
      const parsed = parseNumericInput(numericValue);
      if (!numericValue.trim() || Number.isNaN(parsed)) {
        playSound('wrong');
        setSelectionNotice('Enter a valid numeric value first!');
        setTimeout(() => setSelectionNotice(null), 2000);
        return;
      }
      isCorrect = Math.abs(parsed - currentQ.answer) <= currentQ.tolerance;
      submittedStr = `${numericValue.trim()}${currentQ.unit ? ` ${currentQ.unit}` : ''}`;

      if (!isCorrect && currentQ.commonMistakes) {
        const hit = currentQ.commonMistakes.find(
          (m) => Math.abs(parsed - m.value) <= Math.max(currentQ.tolerance, 0.05)
        );
        if (hit) {
          matchedMistake = hit.feedback;
        }
      }
    }

    setLastSubmittedDisplay(submittedStr);
    setTargetedMistakeFeedback(matchedMistake);

    if (isCorrect) {
      playSound('correct');
      const outcome = applyCorrectAnswer(isPractice);
      let cDelta = outcome.coinsDelta;
      if (isPractice) {
        const sLevel = Math.min(config.rules.maxStreakLevel, practiceStreak);
        cDelta = config.rules.correct + sLevel * config.rules.streakBonusPerLevel;
        setPracticeCash((c) => c + cDelta);
        setPracticeStreak((s) => Math.min(config.rules.maxStreakLevel, s + 1));
      }
      setCorrectCount((c) => c + 1);
      setEarnedSessionCoins((s) => s + cDelta);
      setEarnedSessionXp((x) => x + outcome.xpDelta);
      setLastCoinsDelta(cDelta);
      setLastXpDelta(outcome.xpDelta);
      setShieldBlocked(false);
      setPhase('correct');
    } else {
      playSound('wrong');
      if (isPractice) {
        setPracticeCash((c) => Math.max(0, c - Math.abs(config.rules.wrong)));
        setPracticeLives((l) => Math.max(0, l - 1));
        setPracticeStreak(0);
        setShieldBlocked(false);
        setLastCoinsDelta(config.rules.wrong);
      } else {
        const wrongOutcome = applyWrongAnswer(false);
        setShieldBlocked(wrongOutcome.blockedByShield);
        setLastCoinsDelta(wrongOutcome.coinsDelta);
      }
      setPhase('wrong');
    }
  };

  const handleContinueAfterFeedback = () => {
    playSound('click');

    if (displayedCash <= config.rules.insolvencyAt) {
      setPhase('bankrupt');
      return;
    }

    if (displayedLives <= 0) {
      setPhase('round-failed');
      return;
    }

    if (qIndex + 1 < sessionQuestions.length) {
      setQIndex((i) => i + 1);
      resetQuestionInputs();
      setPhase('question');
    } else {
      const accuracy = correctCount / sessionQuestions.length;
      const { stars } = completeDistrictRun(
        node.id,
        node.patioId,
        accuracy,
        earnedSessionCoins,
        isPractice
      );
      setRoundResultStars(isPractice ? computeStarsFromAccuracy(accuracy) : stars);
      playSound('victory');
      setPhase('summary');
    }
  };

  const formatCorrectAnswerDisplay = (q: CourseQuestion): string => {
    if (q.type === 'mcq') return q.answerText;
    if (q.type === 'truefalse') return q.answer ? 'True' : 'False';
    if (q.unit === '€') {
      return `${q.answer < 0 ? '-' : ''}€${Math.abs(q.answer).toLocaleString('en-US')}`;
    }
    return `${q.answer}${q.unit ? ` ${q.unit}` : ''}`;
  };

  // ==================== BANKRUPTCY (€0 CASH) ====================
  if (phase === 'bankrupt') {
    return (
      <div className="max-w-lg mx-auto w-full px-4 py-8 flex flex-col items-center text-center gap-5">
        <div className="w-28 h-28 rounded-full overflow-hidden bg-error-container shadow-[0_6px_0_0_#93000a]">
          <GameImage
            src={STITCH_IMAGES.donEuroWorried}
            alt="The Auditor collecting overdue payment"
            className="w-full h-full object-cover"
            fallbackIcon="money_off"
          />
        </div>
        <div>
          <span className="inline-block bg-error-container text-on-error-container px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest">
            €0 Cash Remaining
          </span>
          <h2 className="font-display text-3xl font-bold text-error mt-2">Treasury Insolvent!</h2>
          <p className="text-sm font-semibold text-on-surface-variant mt-1">
            {isPractice
              ? 'Practice cash dropped to €0. Refill to €500 or return to the map.'
              : 'Take a €500 Rescue Loan to keep going. Completed districts, patios, badges & XP stay safe.'}
          </p>
        </div>

        <div className="w-full bg-surface-container-lowest rounded-2xl p-4 shadow-[0_4px_0_0_#e5ddcc] grid grid-cols-2 gap-3 text-left">
          <div className="bg-surface-container-low rounded-xl p-3">
            <span className="text-xs font-extrabold text-on-surface-variant block">Rescue Loan</span>
            <span className="text-xl font-black text-primary tabular-nums">+€500 Cash</span>
          </div>
          <div className="bg-surface-container-low rounded-xl p-3">
            <span className="text-xs font-extrabold text-on-surface-variant block">Loans Taken</span>
            <span className="text-xl font-black text-on-surface tabular-nums">
              {progress.loansTaken + (isPractice ? 0 : 1)}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3 w-full">
          <button
            type="button"
            onClick={handleTakeLoan}
            className="w-full min-h-[54px] rounded-2xl bg-secondary-container text-on-secondary-fixed text-base font-black shadow-[0_5px_0_0_#b8851b] active:translate-y-1 transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <span className="material-symbols-outlined icon-filled">account_balance</span>
            <span>{isPractice ? 'Restart Practice (€500)' : 'Restart with €500 Rescue Loan'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              playSound('click');
              goToTab('map');
            }}
            className="w-full min-h-[48px] rounded-2xl bg-surface-container-low text-on-surface text-sm font-extrabold shadow-[0_4px_0_0_#e5ddcc] cursor-pointer"
          >
            Back to Map
          </button>
        </div>
      </div>
    );
  }

  // ==================== 3 LIVES LOST ====================
  if (phase === 'round-failed') {
    return (
      <div className="max-w-lg mx-auto w-full px-4 py-8 flex flex-col items-center text-center gap-5">
        <div className="w-24 h-24 rounded-full bg-error-container text-error flex items-center justify-center shadow-[0_6px_0_0_#93000a]">
          <span className="material-symbols-outlined icon-filled text-5xl">heart_broken</span>
        </div>
        <div>
          <span className="text-xs font-black uppercase tracking-wider text-error">
            3 Lives Lost
          </span>
          <h2 className="font-display text-3xl font-bold text-on-surface mt-1">Round Failed</h2>
          <p className="text-sm font-semibold text-on-surface-variant mt-1">
            Your €{displayedCash.toLocaleString()} cash is safe — retry {node.name} with fresh lives!
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full">
          <button
            type="button"
            onClick={handleRestartRound}
            className="flex-1 min-h-[52px] rounded-2xl bg-primary-container text-on-primary font-extrabold shadow-[0_5px_0_0_#164387] cursor-pointer"
          >
            Retry District
          </button>
          <button
            type="button"
            onClick={() => {
              if (!isPractice) restoreHearts();
              goToTab('map');
            }}
            className="flex-1 min-h-[52px] rounded-2xl bg-surface-container-low text-on-surface font-extrabold shadow-[0_4px_0_0_#e5ddcc] cursor-pointer"
          >
            Back to Map
          </button>
        </div>
      </div>
    );
  }

  // ==================== FEEDBACK: CORRECT ANSWER ====================
  if (phase === 'correct') {
    const confettiColors = [
      'bg-tertiary-container',
      'bg-tertiary-fixed-dim',
      'bg-secondary-container',
      'bg-primary-fixed-dim',
    ];
    return (
      <div className="max-w-xl mx-auto w-full px-4 pb-10 pt-3 flex flex-col gap-4 relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden" aria-hidden="true">
          {Array.from({ length: 18 }).map((_, i) => (
            <div
              key={i}
              className={`absolute w-2.5 h-2.5 rounded-sm animate-confetti ${confettiColors[i % confettiColors.length]}`}
              style={{
                left: `${(i * 17 + 7) % 96}%`,
                top: '-12px',
                animationDelay: `${(i % 7) * 60}ms`,
              }}
            />
          ))}
        </div>

        <div className="flex items-center justify-between gap-2 relative z-10">
          <div className="flex items-center gap-2 bg-surface-container-lowest px-4 py-2 rounded-full shadow-[0_4px_0_0_#e5ddcc]">
            <span className="text-xl font-black text-on-surface tabular-nums">
              €{displayedCash.toLocaleString()}
            </span>
            <span className="text-xs font-extrabold text-tertiary bg-tertiary-fixed px-2 py-0.5 rounded-full">
              +€{lastCoinsDelta}
            </span>
          </div>

          <div className="flex items-center gap-1.5 bg-secondary-fixed px-4 py-2 rounded-full shadow-[0_4px_0_0_#f9bd39]">
            <span className="material-symbols-outlined icon-filled text-error text-xl">
              local_fire_department
            </span>
            <span className="text-sm font-extrabold text-on-secondary-fixed">
              x{displayedStreak} · +{lastXpDelta} XP
            </span>
          </div>
        </div>

        <div className="relative bg-surface-container-lowest rounded-3xl p-5 shadow-[0_6px_0_0_#e5ddcc] flex flex-col items-center text-center z-10">
          <div className="flex items-center justify-center gap-4 my-1">
            <div className="w-28 h-28 rounded-full overflow-hidden bg-secondary-fixed p-1 shadow-[0_4px_0_0_#b8851b] shrink-0">
              <GameImage
                src={STITCH_IMAGES.donEuroCelebrating}
                alt="Don Euro celebrating"
                className="w-full h-full rounded-full object-cover"
                fallbackIcon="celebration"
              />
            </div>

            <div className="flex flex-col items-center gap-1 bg-primary-fixed/40 p-3 rounded-2xl">
              <BloomingPotSvg />
              <span className="text-xs font-extrabold text-on-primary-fixed">
                {isPractice ? 'Practice +50% XP' : `Q ${qIndex + 1}/10`}
              </span>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 bg-tertiary-fixed px-4 py-1 rounded-xl shadow-[0_3px_0_0_#00723b] -rotate-3 my-2">
            <span className="material-symbols-outlined icon-filled text-on-tertiary-fixed text-base">
              verified
            </span>
            <span className="text-sm font-black text-on-tertiary-fixed tracking-wider">PAID</span>
          </div>

          <h2 className="font-display text-3xl font-bold text-tertiary">¡Exacto!</h2>
          <p className="text-sm font-semibold text-on-surface-variant mt-0.5">
            Answer: <strong className="text-on-surface">{formatCorrectAnswerDisplay(currentQ)}</strong>
          </p>
        </div>

        <div className="bg-surface-container-lowest rounded-3xl p-5 shadow-[0_5px_0_0_#e5ddcc] flex flex-col gap-3 relative z-10">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined icon-filled text-primary text-xl">
                lightbulb
              </span>
              <span className="text-base font-extrabold text-on-surface">Worked Solution</span>
            </div>
            <span className="text-xs font-extrabold text-on-surface-variant">{currentQ.source}</span>
          </div>

          {currentQ.formula && (
            <div className="bg-primary-fixed/30 rounded-2xl p-3">
              <p className="text-sm font-extrabold text-primary">{currentQ.formula}</p>
            </div>
          )}

          <p className="text-sm font-semibold text-on-surface-variant leading-relaxed">
            {currentQ.explanation}
          </p>
        </div>

        <button
          type="button"
          onClick={handleContinueAfterFeedback}
          className="w-full min-h-[54px] bg-primary-container text-on-primary rounded-2xl shadow-[0_5px_0_0_#164387] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2 text-base font-extrabold cursor-pointer"
        >
          <span>
            {qIndex + 1 < sessionQuestions.length ? 'Next Question' : 'View District Results'}
          </span>
          <span className="material-symbols-outlined text-xl">arrow_forward</span>
        </button>
      </div>
    );
  }

  // ==================== FEEDBACK: WRONG ANSWER ====================
  if (phase === 'wrong') {
    return (
      <div className="max-w-xl mx-auto w-full px-4 pb-10 pt-3 flex flex-col gap-4">
        <div className="flex flex-col gap-3 rounded-3xl p-4 bg-error-container/35 shadow-[0_0_0_3px_rgba(186,26,26,0.75)] animate-shake">
          <div className="flex items-center justify-between bg-surface-container-lowest rounded-2xl px-4 py-2.5 shadow-sm">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined icon-filled text-error text-xl">
                cancel
              </span>
              <span className="text-sm font-extrabold text-error uppercase">
                {shieldBlocked ? 'Shield Blocked Penalty!' : 'Payment Falls Due (-€150)'}
              </span>
            </div>
            <div className="flex items-center gap-1">
              {Array.from({ length: displayedMaxLives }).map((_, idx) => (
                <span
                  key={idx}
                  className={`material-symbols-outlined icon-filled text-lg ${
                    idx < displayedLives ? 'text-error' : 'text-outline-variant'
                  }`}
                >
                  {idx < displayedLives ? 'favorite' : 'heart_broken'}
                </span>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3.5 bg-surface-container-lowest rounded-2xl p-4 shadow-sm">
            <div className="shrink-0 w-16 h-16 rounded-full overflow-hidden bg-error-container/40">
              <GameImage
                src={STITCH_IMAGES.donEuroWorried}
                alt="The Auditor overdue notice"
                className="w-full h-full object-cover"
                fallbackIcon="sentiment_worried"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-extrabold text-error uppercase">
                Your answer: {lastSubmittedDisplay} · Correct: {formatCorrectAnswerDisplay(currentQ)}
              </span>
              <p className="text-sm font-semibold text-on-surface leading-snug mt-0.5">
                {targetedMistakeFeedback ||
                  'A payment fell due! Check the working below before the next round.'}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-2 bg-surface-container-lowest rounded-2xl p-4 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined icon-filled text-primary text-lg">
                  lightbulb
                </span>
                <h2 className="text-sm font-extrabold text-on-surface">Worked Solution</h2>
              </div>
              <span className="text-xs font-bold text-on-surface-variant tabular-nums">
                Cash: €{displayedCash.toLocaleString()}
              </span>
            </div>
            {currentQ.formula && (
              <p className="text-xs font-extrabold text-primary bg-primary-fixed/30 rounded-xl px-3 py-2">
                {currentQ.formula}
              </p>
            )}
            <p className="text-sm font-semibold text-on-surface-variant leading-relaxed">
              {currentQ.explanation}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleContinueAfterFeedback}
          className="w-full min-h-[54px] rounded-2xl bg-primary-container text-on-primary text-base font-extrabold flex items-center justify-center gap-2 shadow-[0_5px_0_0_#164387] active:translate-y-1 active:shadow-none transition-all cursor-pointer"
        >
          <span>
            {displayedCash <= 0
              ? 'Continue to Treasury Notice'
              : displayedLives <= 0
              ? 'View Round Status'
              : qIndex + 1 < sessionQuestions.length
              ? 'Next Question'
              : 'View District Results'}
          </span>
          <span className="material-symbols-outlined text-xl">arrow_forward</span>
        </button>
      </div>
    );
  }

  // ==================== TRIAL SUMMARY ====================
  if (phase === 'summary') {
    const accuracyPct = Math.round((correctCount / sessionQuestions.length) * 100);
    const passed = accuracyPct >= 50;

    return (
      <div className="max-w-lg mx-auto w-full px-4 py-8 flex flex-col items-center text-center gap-5">
        <div className="relative w-32 h-32 rounded-3xl overflow-hidden shadow-[0_6px_0_0_#e5ddcc]">
          <GameImage
            src={node.imageUrl}
            alt={node.name}
            className="w-full h-full object-cover"
            fallbackIcon="emoji_events"
          />
        </div>

        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-primary">
            {node.trialLabel} {isPractice ? '· Free-Practice' : '· Campaign'}
          </span>
          <h2 className="font-display text-3xl font-bold text-on-surface mt-1">
            {isPractice
              ? 'Practice Complete!'
              : passed
              ? `${node.name} Cleared!`
              : 'Below 50% Pass Mark'}
          </h2>
          <p className="text-base font-semibold text-on-surface-variant mt-1">
            {correctCount}/{sessionQuestions.length} accurate ({accuracyPct}%)
          </p>
          <p className="text-xs font-extrabold text-tertiary mt-1">
            {isPractice
              ? `Free-Practice awards +${earnedSessionXp} XP (50%).`
              : passed
              ? 'Patio bloomed & next district unlocked!'
              : 'Score ≥50% to earn 1★ and unlock the next district.'}
          </p>
        </div>

        {!isPractice && (
          <div className="flex items-center justify-center gap-2">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className={`material-symbols-outlined text-4xl ${
                  i < roundResultStars
                    ? 'icon-filled text-secondary-container'
                    : 'text-surface-container-highest'
                }`}
              >
                star
              </span>
            ))}
          </div>
        )}

        <div className="w-full bg-surface-container-lowest rounded-2xl p-4 shadow-[0_5px_0_0_#e5ddcc] grid grid-cols-2 gap-4">
          <div className="bg-surface-container-low rounded-xl p-3">
            <span className="text-xs font-extrabold text-on-surface-variant block">
              {isPractice ? 'Practice XP' : 'Euros Earned'}
            </span>
            <span className="text-2xl font-black text-tertiary tabular-nums">
              {isPractice ? `+${earnedSessionXp} XP` : `+€${earnedSessionCoins}`}
            </span>
          </div>
          <div className="bg-surface-container-low rounded-xl p-3">
            <span className="text-xs font-extrabold text-on-surface-variant block">Treasury</span>
            <span className="text-2xl font-black text-on-surface tabular-nums">
              €{progress.coins.toLocaleString()}
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full">
          <button
            type="button"
            onClick={handleRestartRound}
            className="flex-1 min-h-[52px] rounded-2xl bg-surface-container-low text-on-surface text-sm font-extrabold shadow-[0_4px_0_0_#e5ddcc] cursor-pointer"
          >
            Play Again
          </button>
          <button
            type="button"
            onClick={() => {
              playSound('click');
              goToTab('map');
            }}
            className="flex-1 min-h-[52px] rounded-2xl bg-primary-container text-on-primary text-base font-extrabold shadow-[0_5px_0_0_#164387] active:translate-y-1 transition-all cursor-pointer"
          >
            Back to Map
          </button>
        </div>
      </div>
    );
  }

  // ==================== QUESTION CHALLENGE VIEW ====================
  const progressPct = Math.round(((qIndex + 1) / sessionQuestions.length) * 100);

  return (
    <div className="flex flex-col w-full pb-12">
      <div className="max-w-5xl mx-auto w-full px-4 pt-3 flex flex-col gap-4">
        {/* Clean Airy HUD Bar */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-1 bg-surface-container-lowest px-3 py-1.5 rounded-full shadow-[0_3px_0_0_#e5ddcc]">
              {Array.from({ length: displayedMaxLives }).map((_, idx) => (
                <span
                  key={idx}
                  className={`material-symbols-outlined icon-filled text-[18px] ${
                    idx < displayedLives ? 'text-error' : 'text-outline-variant'
                  }`}
                >
                  favorite
                </span>
              ))}
            </div>

            <div className="flex items-center gap-1.5 bg-secondary-fixed/75 px-3.5 py-1.5 rounded-full shadow-[0_3px_0_0_#f0cf82]">
              <span className="material-symbols-outlined icon-filled text-secondary text-[18px]">
                local_fire_department
              </span>
              <span className="text-xs font-extrabold text-on-secondary-fixed">
                {isPractice ? 'Practice (50% XP)' : `Streak x${displayedStreak} (+€${nextRewardPreview})`}
              </span>
            </div>

            <div className="flex items-center gap-1.5 bg-tertiary text-on-tertiary px-3.5 py-1.5 rounded-full shadow-[0_3px_0_0_#005229]">
              <span className="material-symbols-outlined icon-filled text-secondary-container text-[18px]">
                monetization_on
              </span>
              <span className="text-sm font-black tabular-nums">
                €{displayedCash.toLocaleString()}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-1.5 bg-surface-container-lowest p-3 rounded-2xl shadow-[0_3px_0_0_#e5ddcc]">
            <div className="flex items-center justify-between text-on-surface">
              <span className="text-xs font-extrabold">
                Question {qIndex + 1} of {sessionQuestions.length}
              </span>
              <span className="text-xs font-extrabold text-tertiary">
                {correctCount} Correct · {topicMeta?.name || node.name}
              </span>
            </div>
            <div className="w-full h-2.5 bg-surface-container rounded-full overflow-hidden">
              <div
                className="h-full bg-tertiary rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Desktop 2-Column Split */}
        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-5 items-start">
          {/* Left: Photo-Led Airy Case Card */}
          <div className="lg:col-span-6 w-full bg-surface-container-lowest rounded-3xl overflow-hidden shadow-[0_5px_0_0_#e5ddcc] flex flex-col">
            <div className="relative h-36 sm:h-40 w-full bg-surface-container">
              <GameImage
                src={node.imageUrl}
                alt={node.name}
                className="w-full h-full object-cover"
                fallbackIcon={node.icon}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-inverse-surface/90 via-inverse-surface/25 to-transparent" />

              <span className="absolute top-3 right-3 bg-surface-container-lowest/95 text-on-surface text-[11px] font-black uppercase px-2.5 py-0.5 rounded-full shadow-sm">
                {currentQ.difficulty}
              </span>

              <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-2 text-white">
                <div>
                  <span className="text-[11px] font-bold text-secondary-fixed uppercase tracking-wider">
                    Topic {currentQ.topic} · {currentQ.source}
                  </span>
                  <h2 className="font-display text-xl font-bold leading-tight">{node.name}</h2>
                </div>
              </div>
            </div>

            <div className="p-5 flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <GameImage
                  src={STITCH_IMAGES.donEuroHero}
                  alt="Don Euro"
                  className="w-10 h-10 rounded-full object-cover shrink-0 ring-2 ring-secondary-fixed"
                  fallbackIcon="euro"
                />
                <p className="text-base font-semibold text-on-surface leading-relaxed">
                  {currentQ.scenario}
                </p>
              </div>

              <div className="bg-primary-fixed/35 p-4 rounded-2xl">
                <p className="text-base font-extrabold text-primary leading-snug">
                  {currentQ.question}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Answer Controls + Hint & Slide Support */}
          <div className="lg:col-span-6 w-full flex flex-col gap-3">
            {currentQ.type === 'mcq' && (
              <div className="flex flex-col gap-2.5">
                {currentQ.options.map((optText, idx) => {
                  const isSelected = selectedMcqIdx === idx;
                  const isEliminated = eliminatedMcqIndices.includes(idx);
                  const letters = ['A', 'B', 'C', 'D'];
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isEliminated}
                      onClick={() => {
                        playSound('click');
                        setSelectedMcqIdx(idx);
                        setSelectionNotice(null);
                      }}
                      className={`text-left w-full min-h-[58px] p-3.5 rounded-2xl border-2 active:translate-y-[3px] transition-all flex items-center justify-between gap-3 cursor-pointer ${
                        isEliminated
                          ? 'opacity-40 bg-surface-container-high border-outline-variant/30 shadow-none cursor-not-allowed line-through'
                          : isSelected
                          ? 'bg-primary-fixed/40 border-primary shadow-[0_5px_0_0_#1f5fbf]'
                          : 'bg-surface-container-lowest text-on-surface border-outline-variant/50 shadow-[0_5px_0_0_#e5ddcc]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-8 h-8 rounded-xl bg-surface-container flex items-center justify-center text-sm text-primary font-black shrink-0">
                          {letters[idx] || idx + 1}
                        </span>
                        <span className="text-sm leading-snug font-extrabold text-on-surface">
                          {optText}
                        </span>
                      </div>
                      <span
                        className={`material-symbols-outlined text-[22px] shrink-0 ${
                          isSelected ? 'text-primary icon-filled' : 'text-outline'
                        }`}
                      >
                        {isSelected ? 'check_circle' : 'radio_button_unchecked'}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            {currentQ.type === 'truefalse' && (
              <div className="grid grid-cols-2 gap-3">
                {[
                  { val: true, label: 'TRUE', icon: 'check_circle' },
                  { val: false, label: 'FALSE', icon: 'cancel' },
                ].map((choice) => {
                  const isSelected = selectedBool === choice.val;
                  return (
                    <button
                      key={choice.label}
                      type="button"
                      onClick={() => {
                        playSound('click');
                        setSelectedBool(choice.val);
                        setSelectionNotice(null);
                      }}
                      className={`min-h-[84px] p-4 rounded-2xl border-2 active:translate-y-1 transition-all flex flex-col items-center justify-center gap-1.5 cursor-pointer ${
                        isSelected
                          ? 'bg-primary-fixed/50 border-primary text-primary shadow-[0_5px_0_0_#1f5fbf]'
                          : 'bg-surface-container-lowest text-on-surface border-outline-variant/50 shadow-[0_5px_0_0_#e5ddcc]'
                      }`}
                    >
                      <span className="material-symbols-outlined icon-filled text-3xl">
                        {choice.icon}
                      </span>
                      <span className="text-base font-black">{choice.label}</span>
                    </button>
                  );
                })}
              </div>
            )}

            {currentQ.type === 'numeric' && (
              <div className="bg-surface-container-lowest rounded-2xl p-4 shadow-[0_5px_0_0_#e5ddcc] flex flex-col gap-3">
                <label
                  htmlFor="numeric-answer-input"
                  className="text-xs font-extrabold uppercase tracking-wider text-on-surface-variant"
                >
                  Enter Figure ({currentQ.unit || 'exact'})
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Toggle negative sign"
                    onClick={() => {
                      playSound('click');
                      setNumericValue((prev) =>
                        prev.startsWith('-') ? prev.slice(1) : `-${prev}`
                      );
                    }}
                    className="w-12 h-13 rounded-xl bg-surface-container text-primary font-black text-lg shadow-[0_3px_0_0_#e5ddcc] active:translate-y-0.5 cursor-pointer shrink-0"
                  >
                    ±
                  </button>
                  <input
                    id="numeric-answer-input"
                    type="text"
                    inputMode="decimal"
                    value={numericValue}
                    onChange={(e) => {
                      setNumericValue(e.target.value);
                      setSelectionNotice(null);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleConfirm();
                      }
                    }}
                    placeholder="e.g. 200 or -500"
                    className="flex-1 min-w-0 h-13 px-4 rounded-xl bg-surface-container-low text-xl font-black text-on-surface tabular-nums outline-none border-2 border-outline-variant/40 focus:border-primary"
                  />
                  {currentQ.unit && (
                    <span className="h-13 px-3.5 rounded-xl bg-primary-fixed text-on-primary-fixed font-black text-sm flex items-center justify-center shrink-0">
                      {currentQ.unit}
                    </span>
                  )}
                </div>
                <p className="text-xs font-semibold text-on-surface-variant">
                  Round break-even up · Fractional payback · NPV @ 8%
                </p>
              </div>
            )}

            {/* Strategic Hints & Formula Row */}
            <div className="grid grid-cols-2 gap-2.5 mt-1">
              <button
                type="button"
                onClick={handleUseHint}
                disabled={showHintCard}
                className="min-h-[48px] px-3 py-2 rounded-2xl bg-surface-container-lowest text-on-surface shadow-[0_3px_0_0_#e5ddcc] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
              >
                <span className="material-symbols-outlined icon-filled text-secondary text-[20px]">
                  lightbulb
                </span>
                <div className="flex flex-col text-left">
                  <span className="text-xs font-extrabold leading-tight">
                    {showHintCard ? 'Hint Shown' : 'Banker Hint'}
                  </span>
                  <span className="text-[11px] text-secondary font-black">
                    {!isPractice && (progress.ownedItems.hint || 0) > 0
                      ? `Owned (${progress.ownedItems.hint})`
                      : '-€50 Cash'}
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  setShowFormulaInline((v) => !v);
                }}
                className="min-h-[48px] px-3 py-2 rounded-2xl bg-surface-container-lowest text-on-surface shadow-[0_3px_0_0_#e5ddcc] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span className="material-symbols-outlined text-primary text-[20px]">
                  menu_book
                </span>
                <span className="text-xs font-extrabold">Formulas</span>
              </button>
            </div>

            {/* Expandable Banker Hint Card + Course Slide Support Referrals */}
            {showHintCard && (
              <div className="bg-secondary-fixed/50 border border-secondary/30 p-3.5 rounded-2xl text-on-surface flex flex-col gap-2.5">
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
                      {currentQ.source}
                    </span>
                  </div>
                </div>
                <p className="text-sm font-semibold">{currentQ.hint}</p>

                <div className="pt-2 border-t border-secondary/20 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      playSound('click');
                      openSlideSupport({
                        questionId: currentQ.id,
                        topic: currentQ.topic,
                        source: currentQ.source,
                        formula: currentQ.formula,
                      });
                    }}
                    className="flex-1 min-w-[160px] min-h-[38px] px-3 py-1.5 rounded-xl bg-primary-container text-on-primary text-xs font-extrabold shadow-[0_3px_0_0_#164387] active:translate-y-0.5 active:shadow-none transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[16px]">slideshow</span>
                    <span>Course Slide Support</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playSound('click');
                      openFormulaSheet(currentQ.topic);
                    }}
                    className="min-h-[38px] px-3 py-1.5 rounded-xl bg-surface-container-lowest text-primary text-xs font-extrabold shadow-[0_3px_0_0_#e5ddcc] active:translate-y-0.5 active:shadow-none transition-all flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-[16px]">menu_book</span>
                    <span>Topic {currentQ.topic} Formulas</span>
                  </button>
                </div>
              </div>
            )}

            {/* Expandable Formula Card */}
            {showFormulaInline && (
              <div className="bg-primary-fixed/25 p-3.5 rounded-2xl text-on-surface flex flex-col gap-2">
                <div className="flex items-center justify-between text-primary gap-2 flex-wrap">
                  <span className="text-xs font-extrabold">{currentQ.source}</span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        playSound('click');
                        openSlideSupport({
                          questionId: currentQ.id,
                          topic: currentQ.topic,
                          source: currentQ.source,
                          formula: currentQ.formula,
                        });
                      }}
                      className="text-primary font-extrabold text-xs underline cursor-pointer"
                    >
                      Slide Support
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        playSound('click');
                        openFormulaSheet(currentQ.topic);
                      }}
                      className="text-primary font-extrabold text-xs underline cursor-pointer"
                    >
                      Topic Formulas
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowFormulaInline(false)}
                      className="text-on-surface-variant font-bold text-xs cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                </div>
                <div className="bg-surface-container-lowest p-2.5 rounded-xl">
                  <p className="text-xs font-extrabold text-primary">
                    {currentQ.formula || 'Verify revenue timing vs. actual cash flow.'}
                  </p>
                </div>
              </div>
            )}

            {selectionNotice && (
              <div className="rounded-xl bg-error-container text-on-error-container px-4 py-2.5 text-sm font-extrabold text-center">
                {selectionNotice}
              </div>
            )}

            {/* Confirm CTA */}
            <button
              type="button"
              onClick={handleConfirm}
              className="w-full min-h-[54px] mt-1 rounded-2xl bg-primary-container text-on-primary shadow-[0_5px_0_0_#164387] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[22px]">verified</span>
              <span className="text-base font-extrabold tracking-wide">
                Confirm (+€{nextRewardPreview} / -€150)
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
