import React, { useEffect, useRef, useState } from 'react';
import { COURSE_SWIPE_EVENTS, RANDOM_SWIPE_POOL, STITCH_IMAGES } from '../data/gameData';
import { SwipeEventCard } from '../types/game';
import { useGame } from '../context/GameContext';
import { GameImage } from '../components/GameImage';

const TOTAL_TIME = 45;

function shuffleCards(cards: SwipeEventCard[]): SwipeEventCard[] {
  const copy = [...cards];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const MiniGame1ProfitCash: React.FC = () => {
  const { earnCoinsAndXp, updateHighScore, goToTab, playSound, progress } = useGame();

  const [roundMode, setRoundMode] = useState<'course' | 'random'>('course');
  const [deck, setDeck] = useState<SwipeEventCard[]>(COURSE_SWIPE_EVENTS);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(1);
  const [bestCombo, setBestCombo] = useState(1);
  const [correctCount, setCorrectCount] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const [finished, setFinished] = useState(false);

  const [donMood, setDonMood] = useState<'CHEERING' | 'IMPRESSED' | 'COACHING'>('CHEERING');
  const [donSpeech, setDonSpeech] = useState(
    '“¡Vamos! Round 1 uses exact Topic 1 & Topic 4 cases: cash in the register isn’t always revenue!”'
  );

  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [flyDirection, setFlyDirection] = useState<'left' | 'right' | 'up' | null>(null);
  const startRef = useRef({ x: 0, y: 0 });
  const rewardedRef = useRef(false);

  useEffect(() => {
    if (finished) return;
    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [finished]);

  useEffect(() => {
    if (finished && !rewardedRef.current) {
      rewardedRef.current = true;
      const bonusCoins = correctCount > 0 ? correctCount * 35 + bestCombo * 15 : 0;
      earnCoinsAndXp(bonusCoins, correctCount > 0 ? 40 : 10);
      if (score > progress.highScores.miniGame1) {
        updateHighScore({ miniGame1: score });
      }
      playSound('victory');
    }
  }, [
    finished,
    correctCount,
    bestCombo,
    score,
    earnCoinsAndXp,
    updateHighScore,
    playSound,
    progress.highScores.miniGame1,
  ]);

  const activeItem = deck[currentIndex];
  const accuracy = answeredCount === 0 ? 100 : Math.round((correctCount / answeredCount) * 100);
  const timerOffset = 94.2 * (1 - timeLeft / TOTAL_TIME);

  const handleChoice = (direction: 'left' | 'right' | 'up') => {
    if (finished || flyDirection || !activeItem) return;

    const isCorrect = direction === activeItem.answer;
    setAnsweredCount((c) => c + 1);

    if (isCorrect) {
      playSound('correct');
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      setBestCombo((b) => Math.max(b, nextCombo));
      setCorrectCount((c) => c + 1);
      setScore((s) => s + 100 * nextCombo);
      setDonMood('IMPRESSED');
      setDonSpeech(`"${activeItem.explain}"`);
    } else {
      playSound('wrong');
      setCombo(1);
      setDonMood('COACHING');
      setDonSpeech(`"Not quite! ${activeItem.explain}"`);
    }

    setFlyDirection(direction);
    setDragOffset({ x: 0, y: 0 });

    window.setTimeout(() => {
      setFlyDirection(null);
      if (currentIndex + 1 >= deck.length) {
        setFinished(true);
      } else {
        setCurrentIndex((i) => i + 1);
      }
    }, 220);
  };

  const startRound = (mode: 'course' | 'random') => {
    playSound('click');
    rewardedRef.current = false;
    setRoundMode(mode);
    setDeck(
      mode === 'course'
        ? COURSE_SWIPE_EVENTS
        : shuffleCards([...COURSE_SWIPE_EVENTS, ...RANDOM_SWIPE_POOL]).slice(0, 8)
    );
    setCurrentIndex(0);
    setScore(0);
    setCombo(1);
    setBestCombo(1);
    setCorrectCount(0);
    setAnsweredCount(0);
    setTimeLeft(TOTAL_TIME);
    setFinished(false);
    setDragOffset({ x: 0, y: 0 });
    setFlyDirection(null);
    setDonMood('CHEERING');
    setDonSpeech(
      mode === 'course'
        ? '“Course Round: exact Topic 1 & Topic 4 events from your slides!”'
        : '“Randomized Round: 8 mixed tourism finance cards shuffled!”'
    );
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (finished || flyDirection) return;
    setIsDragging(true);
    startRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setDragOffset({
      x: e.clientX - startRef.current.x,
      y: e.clientY - startRef.current.y,
    });
  };

  const handlePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    const { x: dx, y: dy } = dragOffset;
    if (dy < -70 && Math.abs(dy) > Math.abs(dx)) {
      handleChoice('up');
    } else if (dx < -70) {
      handleChoice('left');
    } else if (dx > 70) {
      handleChoice('right');
    } else {
      setDragOffset({ x: 0, y: 0 });
    }
  };

  const badgeUp = isDragging && dragOffset.y < -50 && Math.abs(dragOffset.y) > Math.abs(dragOffset.x);
  const badgeLeft = isDragging && !badgeUp && dragOffset.x < -40;
  const badgeRight = isDragging && !badgeUp && dragOffset.x > 40;

  let cardTransform = `translate(${dragOffset.x}px, ${dragOffset.y}px) rotate(${dragOffset.x * 0.05}deg)`;
  let cardOpacity = 1;
  if (flyDirection === 'left') {
    cardTransform = 'translate(-280px, 0px) rotate(-15deg)';
    cardOpacity = 0;
  } else if (flyDirection === 'right') {
    cardTransform = 'translate(280px, 0px) rotate(15deg)';
    cardOpacity = 0;
  } else if (flyDirection === 'up') {
    cardTransform = 'translate(0px, -260px) rotate(0deg)';
    cardOpacity = 0;
  }

  return (
    <div className="flex flex-col w-full max-w-[520px] mx-auto px-4 pb-8 pt-2 gap-4">
      {/* Mode Switcher: Course Cases vs Randomized */}
      <div className="bg-surface-container-high p-1 rounded-xl grid grid-cols-2 gap-1">
        <button
          type="button"
          onClick={() => startRound('course')}
          className={`py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${
            roundMode === 'course'
              ? 'bg-primary-container text-on-primary shadow-[0_2px_0_0_#164387]'
              : 'text-on-surface-variant'
          }`}
        >
          Round 1: Course Cases
        </button>
        <button
          type="button"
          onClick={() => startRound('random')}
          className={`py-1.5 rounded-lg text-xs font-extrabold cursor-pointer ${
            roundMode === 'random'
              ? 'bg-secondary-container text-on-secondary-fixed shadow-[0_2px_0_0_#b8851b]'
              : 'text-on-surface-variant'
          }`}
        >
          Randomized Round (8)
        </button>
      </div>

      {/* Top Timer / Combo / Score Strip */}
      <div className="flex items-center justify-between gap-2 pt-1">
        <div className="flex items-center gap-2 bg-surface-container-lowest px-4 py-1 rounded-full shadow-[0_3px_0_0_#d9d6ff]">
          <div className="relative w-10 h-10 flex items-center justify-center">
            <svg className="w-10 h-10 -rotate-90" viewBox="0 0 36 36">
              <circle cx="18" cy="18" fill="none" r="15" stroke="#efecff" strokeWidth="4" />
              <circle
                className="transition-all duration-1000 linear"
                cx="18"
                cy="18"
                fill="none"
                r="15"
                stroke="#1f5fbf"
                strokeDasharray="94.2"
                strokeDashoffset={timerOffset}
                strokeLinecap="round"
                strokeWidth="4"
              />
            </svg>
            <span className="absolute text-xs font-extrabold text-on-surface tabular-nums">
              {timeLeft}
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-[11px] font-extrabold text-on-surface-variant">TIME</span>
            <span className="text-sm font-extrabold text-on-surface">SEC</span>
          </div>
        </div>

        <div className="flex items-center gap-1 bg-error-container text-on-error-container px-4 py-2 rounded-full shadow-[0_3px_0_0_#ffdad6] transition-transform duration-200">
          <span className="material-symbols-outlined icon-filled text-lg">
            local_fire_department
          </span>
          <span className="text-base font-extrabold tabular-nums">x{combo}</span>
        </div>

        <div className="flex items-center gap-1 bg-secondary-container text-on-secondary-container px-4 py-2 rounded-full shadow-[0_3px_0_0_#f9bd39]">
          <span className="material-symbols-outlined icon-filled text-lg">monetization_on</span>
          <span className="text-base font-extrabold tabular-nums">{score.toLocaleString()}</span>
        </div>
      </div>

      {/* 3 Directional Action Buttons */}
      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => handleChoice('left')}
          disabled={finished}
          className="flex items-center justify-center gap-1 bg-primary-container text-on-primary py-2 px-2 rounded-xl shadow-[0_4px_0_0_#004395] active:translate-y-1 active:shadow-none transition-all min-h-[48px] cursor-pointer disabled:opacity-50"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          <span className="text-xs font-extrabold tracking-wide">PROFIT</span>
        </button>
        <button
          type="button"
          onClick={() => handleChoice('up')}
          disabled={finished}
          className="flex items-center justify-center gap-1 bg-secondary-container text-on-secondary-container py-2 px-2 rounded-xl shadow-[0_4px_0_0_#f9bd39] active:translate-y-1 active:shadow-none transition-all min-h-[48px] cursor-pointer disabled:opacity-50"
        >
          <span className="material-symbols-outlined text-base">arrow_upward</span>
          <span className="text-xs font-extrabold tracking-wide">BOTH</span>
        </button>
        <button
          type="button"
          onClick={() => handleChoice('right')}
          disabled={finished}
          className="flex items-center justify-center gap-1 bg-tertiary-container text-on-tertiary py-2 px-2 rounded-xl shadow-[0_4px_0_0_#005229] active:translate-y-1 active:shadow-none transition-all min-h-[48px] cursor-pointer disabled:opacity-50"
        >
          <span className="text-xs font-extrabold tracking-wide">CASH</span>
          <span className="material-symbols-outlined text-base">arrow_forward</span>
        </button>
      </div>

      {/* Swipe Card Arena */}
      <div className="relative w-full h-[310px] flex items-center justify-center select-none touch-none">
        {!finished && (
          <>
            <div className="absolute w-[88%] h-[270px] bg-surface-container-high rounded-xl shadow-sm translate-y-4 scale-95 opacity-60" />
            <div className="absolute w-[94%] h-[280px] bg-surface-container-low rounded-xl shadow-md translate-y-2 opacity-85" />
          </>
        )}

        {!finished && activeItem ? (
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            style={{
              transform: cardTransform,
              opacity: cardOpacity,
              transition: isDragging ? 'none' : 'transform 0.2s ease, opacity 0.2s ease',
            }}
            className="relative w-full h-[290px] bg-surface-container-lowest rounded-xl shadow-[0_6px_0_0_#d9d6ff] p-6 flex flex-col justify-between cursor-grab active:cursor-grabbing"
          >
            {badgeLeft && (
              <div className="absolute top-4 left-4 bg-primary-container text-on-primary px-4 py-1 rounded-lg text-base font-extrabold -rotate-12 shadow-md z-10">
                PROFIT
              </div>
            )}
            {badgeRight && (
              <div className="absolute top-4 right-4 bg-tertiary-container text-on-tertiary px-4 py-1 rounded-lg text-base font-extrabold rotate-12 shadow-md z-10">
                CASH
              </div>
            )}
            {badgeUp && (
              <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-secondary-container text-on-secondary-container px-4 py-1 rounded-lg text-base font-extrabold shadow-md z-10">
                BOTH
              </div>
            )}

            <div className="flex items-center justify-between">
              <span className="bg-primary-fixed text-on-primary-fixed px-2.5 py-1 rounded-lg text-xs font-extrabold">
                {activeItem.category}
              </span>
              <span className="text-xs font-extrabold text-on-surface-variant tabular-nums">
                {currentIndex + 1} / {deck.length}
              </span>
            </div>

            <div className="flex flex-col items-center text-center gap-2 my-auto">
              <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center overflow-hidden shadow-sm">
                <GameImage
                  src={STITCH_IMAGES.mg1CourtyardKey}
                  alt="Courtyard scenario"
                  className="w-full h-full object-cover"
                  fallbackIcon="storefront"
                />
              </div>
              <p className="text-lg sm:text-xl font-bold text-on-surface leading-snug">
                {activeItem.text}
              </p>
            </div>

            <div className="flex items-center justify-center gap-1 text-on-surface-variant">
              <span className="material-symbols-outlined text-base">swipe</span>
              <span className="text-sm font-semibold">Swipe Left, Up, or Right</span>
            </div>
          </div>
        ) : (
          <div className="w-full h-full bg-surface-container-lowest rounded-xl shadow-[0_6px_0_0_#d9d6ff] p-6 flex flex-col items-center justify-center text-center gap-3">
            <div className="w-16 h-16 rounded-full bg-tertiary-fixed text-on-tertiary-fixed flex items-center justify-center">
              <span className="material-symbols-outlined icon-filled text-3xl">emoji_events</span>
            </div>
            <h2 className="text-2xl font-extrabold text-on-surface">Patio Treasury Mastered!</h2>
            <p className="text-sm font-semibold text-on-surface-variant">
              You sorted {correctCount}/{deck.length} events with a x{bestCombo} max combo (+€
              {correctCount > 0 ? correctCount * 35 + bestCombo * 15 : 0} &amp; +
              {correctCount > 0 ? 40 : 10} XP earned).
            </p>
            <div className="flex gap-2 w-full">
              <button
                type="button"
                onClick={() => startRound('random')}
                className="flex-1 bg-primary-container text-on-primary px-4 py-2.5 rounded-xl text-sm font-extrabold shadow-[0_4px_0_0_#004395] active:translate-y-1 active:shadow-none transition-all min-h-[48px] cursor-pointer"
              >
                Randomized Round
              </button>
              <button
                type="button"
                onClick={() => {
                  playSound('click');
                  goToTab('mini-games');
                }}
                className="flex-1 bg-surface-container-low text-on-surface px-4 py-2.5 rounded-xl text-sm font-extrabold shadow-[0_4px_0_0_#d9d6ff] active:translate-y-1 active:shadow-none transition-all min-h-[48px] cursor-pointer"
              >
                Arcade Hub
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Don Euro Live Coach Bar */}
      <div className="flex items-end gap-3 bg-surface-container-low p-4 rounded-xl shadow-[0_4px_0_0_#e2dfff]">
        <div className="w-14 h-14 rounded-full bg-secondary-container shrink-0 overflow-hidden shadow-sm">
          <GameImage
            src={STITCH_IMAGES.mg1DonEuro}
            alt="Don Euro"
            className="w-full h-full object-cover"
            fallbackIcon="face"
          />
        </div>
        <div className="flex flex-col gap-1 min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-extrabold text-primary">DON EURO</span>
            <span
              className={`px-1.5 py-0.5 rounded text-[11px] font-extrabold ${
                donMood === 'COACHING'
                  ? 'bg-error-container text-on-error-container'
                  : 'bg-tertiary-fixed text-on-tertiary-fixed'
              }`}
            >
              {donMood}
            </span>
          </div>
          <p className="text-sm font-semibold text-on-surface">{donSpeech}</p>
        </div>
      </div>

      {/* Accuracy & Best Combo Footer */}
      <div className="flex items-center justify-between bg-surface-container-lowest px-4 py-2.5 rounded-full shadow-[0_3px_0_0_#d9d6ff]">
        <div className="flex items-center gap-1.5">
          <span className="material-symbols-outlined icon-filled text-tertiary text-lg">
            check_circle
          </span>
          <span className="text-sm font-extrabold text-on-surface">
            Accuracy: <span className="text-tertiary tabular-nums">{accuracy}%</span>
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="material-symbols-outlined icon-filled text-secondary text-lg">bolt</span>
          <span className="text-sm font-extrabold text-on-surface">
            Best: <span className="text-secondary tabular-nums">x{bestCombo}</span>
          </span>
        </div>
      </div>
    </div>
  );
};
