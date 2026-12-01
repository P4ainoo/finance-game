import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  ActiveScreen,
  GameProgressState,
  MainTab,
  ProfileSubView,
} from '../types/game';
import { config } from '../data/questions';
import { DISTRICT_NODE_ORDER } from '../data/gameData';

const STORAGE_KEY = 'cash_kingdom_cordoba_v2';

function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayDateString(): string {
  const dt = new Date();
  dt.setDate(dt.getDate() - 1);
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function computeLevel(xp: number): number {
  return Math.floor(Math.max(0, xp) / 100) + 1;
}

export function computeStarsFromAccuracy(accuracy: number): number {
  if (accuracy >= config.rules.stars[3]) return 3;
  if (accuracy >= config.rules.stars[2]) return 2;
  if (accuracy >= config.rules.stars[1]) return 1;
  return 0;
}

const createFreshProgress = (): GameProgressState => ({
  coins: config.rules.startingCash,
  xp: 0,
  level: 1,
  hearts: config.rules.lives,
  maxHearts: config.rules.lives,
  answerStreak: 0,
  streakDays: 1,
  lastActiveDate: getTodayDateString(),
  loansTaken: 0,
  freePracticeMode: false,
  demoUnlock: false,
  soundEnabled: true,
  completedNodes: {},
  unlockedPatios: {},
  ownedItems: {},
  earnedBadges: [],
  activeDoubleXpRounds: 0,
  hasAuditorShield: false,
  bossDefeated: false,
  highScores: {
    miniGame1: 0,
    miniGame2BestSurplus: 0,
    miniGame3BestBalance: 0,
    miniGame4Defeated: false,
  },
});

export interface AnswerOutcome {
  coinsDelta: number;
  xpDelta: number;
  newCoins: number;
  newStreak: number;
  blockedByShield?: boolean;
}

export interface SlideSupportTarget {
  questionId: string;
  topic: number;
  source: string;
  formula?: string;
}

interface GameContextValue {
  screen: ActiveScreen;
  progress: GameProgressState;
  totalStars: number;
  allSixDistrictsCompleted: boolean;
  isBossUnlocked: boolean;
  isDistrictCampaignUnlocked: (nodeId: string) => boolean;
  canEnterDistrict: (nodeId: string) => boolean;
  formulaModalOpen: boolean;
  setFormulaModalOpen: (open: boolean) => void;
  formulaModalTopic: number;
  openFormulaSheet: (topicId?: number) => void;
  slideSupportTarget: SlideSupportTarget | null;
  openSlideSupport: (target: SlideSupportTarget) => void;
  closeSlideSupport: () => void;
  navigate: (screen: ActiveScreen) => void;
  goToTab: (tab: MainTab, profileSub?: ProfileSubView) => void;
  goBack: () => void;
  earnCoinsAndXp: (coinsDelta: number, xpDelta: number) => { actualCoins: number; actualXp: number };
  applyCorrectAnswer: (isPractice: boolean) => AnswerOutcome;
  applyWrongAnswer: (isPractice: boolean) => {
    blockedByShield: boolean;
    coinsDelta: number;
    newCoins: number;
  };
  takeRescueLoan: () => void;
  restoreHearts: () => void;
  completeDistrictRun: (
    nodeId: string,
    patioId: string,
    accuracy: number,
    sessionCoins: number,
    isPractice: boolean
  ) => { stars: number };
  buyShopItem: (itemId: string, price: number) => { ok: boolean; reason?: string };
  consumeHintItem: (isPractice?: boolean) => { ok: boolean; costCoins: number };
  upgradePatio: (patioId: string, cost: number) => boolean;
  updateHighScore: (updates: Partial<GameProgressState['highScores']>) => void;
  markBossDefeated: () => void;
  markArcadeBossDefeated: () => void;
  toggleSound: () => void;
  toggleFreePracticeMode: () => void;
  toggleDemoUnlock: () => void;
  playSound: (kind: 'coin' | 'correct' | 'wrong' | 'click' | 'victory') => void;
  fullReset: () => void;
}

const GameContext = createContext<GameContextValue | null>(null);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [screen, setScreen] = useState<ActiveScreen>(() => {
    try {
      const seen = localStorage.getItem('cash_kingdom_seen_splash');
      return seen === '1' ? { type: 'tabs', tab: 'map' } : { type: 'splash' };
    } catch {
      return { type: 'splash' };
    }
  });

  const [historyStack, setHistoryStack] = useState<ActiveScreen[]>([]);
  const [formulaModalOpen, setFormulaModalOpen] = useState(false);
  const [formulaModalTopic, setFormulaModalTopic] = useState<number>(0);
  const [slideSupportTarget, setSlideSupportTarget] = useState<SlideSupportTarget | null>(null);

  const openFormulaSheet = (topicId = 0) => {
    setSlideSupportTarget(null);
    setFormulaModalTopic(topicId);
    setFormulaModalOpen(true);
  };

  const openSlideSupport = (target: SlideSupportTarget) => {
    setFormulaModalOpen(false);
    setSlideSupportTarget(target);
  };

  const closeSlideSupport = () => {
    setSlideSupportTarget(null);
  };

  const [progress, setProgress] = useState<GameProgressState>(() => {
    const fresh = createFreshProgress();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<GameProgressState>;
        const xp = typeof parsed.xp === 'number' ? parsed.xp : fresh.xp;
        return {
          ...fresh,
          ...parsed,
          level: computeLevel(xp),
          completedNodes: parsed.completedNodes || {},
          unlockedPatios: parsed.unlockedPatios || {},
          ownedItems: parsed.ownedItems || {},
          earnedBadges: Array.isArray(parsed.earnedBadges) ? parsed.earnedBadges : [],
          highScores: { ...fresh.highScores, ...(parsed.highScores || {}) },
        };
      }
    } catch {
      // ignore storage errors
    }
    return fresh;
  });

  // Daily calendar streak tracker
  useEffect(() => {
    const today = getTodayDateString();
    const yesterday = getYesterdayDateString();
    setProgress((prev) => {
      if (prev.lastActiveDate === today) return prev;
      const nextStreakDays =
        prev.lastActiveDate === yesterday ? prev.streakDays + 1 : 1;
      return {
        ...prev,
        streakDays: nextStreakDays,
        lastActiveDate: today,
      };
    });
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage errors
    }
  }, [progress]);

  const totalStars = DISTRICT_NODE_ORDER.reduce(
    (sum, id) => sum + (progress.completedNodes[id]?.stars ?? 0),
    0
  );

  const allSixDistrictsCompleted = DISTRICT_NODE_ORDER.every(
    (id) => (progress.completedNodes[id]?.stars ?? 0) >= 1
  );

  const isBossUnlocked = progress.demoUnlock || allSixDistrictsCompleted;

  const isDistrictCampaignUnlocked = (nodeId: string): boolean => {
    if (progress.demoUnlock) return true;
    if (nodeId === 'boss') return allSixDistrictsCompleted;
    const idx = DISTRICT_NODE_ORDER.indexOf(nodeId as (typeof DISTRICT_NODE_ORDER)[number]);
    if (idx <= 0) return true;
    const prevId = DISTRICT_NODE_ORDER[idx - 1];
    return (progress.completedNodes[prevId]?.stars ?? 0) >= 1;
  };

  const canEnterDistrict = (nodeId: string): boolean => {
    if (nodeId === 'boss') return isBossUnlocked;
    return progress.freePracticeMode || isDistrictCampaignUnlocked(nodeId);
  };

  const playSound = (kind: 'coin' | 'correct' | 'wrong' | 'click' | 'victory') => {
    if (!progress.soundEnabled || typeof window === 'undefined') return;
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const now = ctx.currentTime;

      const playTone = (
        freq: number,
        start: number,
        duration: number,
        type: OscillatorType = 'sine',
        gainVal = 0.06
      ) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now + start);
        gain.gain.setValueAtTime(gainVal, now + start);
        gain.gain.exponentialRampToValueAtTime(0.001, now + start + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + start);
        osc.stop(now + start + duration);
      };

      if (kind === 'click') {
        playTone(520, 0, 0.06, 'triangle', 0.04);
      } else if (kind === 'coin') {
        playTone(880, 0, 0.09, 'sine', 0.06);
        playTone(1318, 0.07, 0.14, 'sine', 0.06);
      } else if (kind === 'correct') {
        playTone(523.25, 0, 0.1, 'triangle', 0.07);
        playTone(659.25, 0.08, 0.1, 'triangle', 0.07);
        playTone(783.99, 0.16, 0.2, 'triangle', 0.07);
      } else if (kind === 'wrong') {
        playTone(220, 0, 0.14, 'sawtooth', 0.04);
        playTone(175, 0.12, 0.22, 'sawtooth', 0.04);
      } else if (kind === 'victory') {
        playTone(523.25, 0, 0.11, 'triangle', 0.07);
        playTone(659.25, 0.1, 0.11, 'triangle', 0.07);
        playTone(783.99, 0.2, 0.11, 'triangle', 0.07);
        playTone(1046.5, 0.3, 0.3, 'triangle', 0.08);
      }
    } catch {
      // ignore WebAudio restrictions
    }
  };

  const navigate = (nextScreen: ActiveScreen) => {
    if (screen.type === 'splash' && nextScreen.type !== 'splash') {
      try {
        localStorage.setItem('cash_kingdom_seen_splash', '1');
      } catch {
        // ignore
      }
    }
    setHistoryStack((prev) => [...prev.slice(-10), screen]);
    setScreen(nextScreen);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const goToTab = (tab: MainTab, profileSub?: ProfileSubView) => {
    try {
      localStorage.setItem('cash_kingdom_seen_splash', '1');
    } catch {
      // ignore
    }
    setScreen({ type: 'tabs', tab, profileSub });
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const goBack = () => {
    if (historyStack.length > 0) {
      const prev = historyStack[historyStack.length - 1];
      setHistoryStack((s) => s.slice(0, -1));
      setScreen(prev);
    } else {
      setScreen({ type: 'tabs', tab: 'map' });
    }
  };

  const earnCoinsAndXp = (coinsDelta: number, xpDelta: number) => {
    const mult = progress.activeDoubleXpRounds > 0 ? 2 : 1;
    const actualCoins = coinsDelta;
    const actualXp = xpDelta * mult;
    setProgress((prev) => {
      const nextXp = prev.xp + actualXp;
      return {
        ...prev,
        coins: Math.max(0, prev.coins + actualCoins),
        xp: nextXp,
        level: computeLevel(nextXp),
        activeDoubleXpRounds: Math.max(0, prev.activeDoubleXpRounds - 1),
      };
    });
    return { actualCoins, actualXp };
  };

  const applyCorrectAnswer = (isPractice: boolean): AnswerOutcome => {
    const baseXp = 35;
    if (isPractice) {
      const practiceXp = Math.round(baseXp * 0.5);
      setProgress((prev) => {
        const nextXp = prev.xp + practiceXp;
        return {
          ...prev,
          xp: nextXp,
          level: computeLevel(nextXp),
        };
      });
      return {
        coinsDelta: 0,
        xpDelta: practiceXp,
        newCoins: progress.coins,
        newStreak: 0,
      };
    }

    const currentStreak = Math.min(config.rules.maxStreakLevel, progress.answerStreak);
    const coinsDelta = config.rules.correct + currentStreak * config.rules.streakBonusPerLevel;
    const mult = progress.activeDoubleXpRounds > 0 ? 2 : 1;
    const xpDelta = baseXp * mult;
    const nextStreak = Math.min(config.rules.maxStreakLevel, progress.answerStreak + 1);
    const projectedCoins = progress.coins + coinsDelta;

    setProgress((prev) => {
      const sLevel = Math.min(config.rules.maxStreakLevel, prev.answerStreak);
      const cDelta = config.rules.correct + sLevel * config.rules.streakBonusPerLevel;
      const xpMult = prev.activeDoubleXpRounds > 0 ? 2 : 1;
      const xDelta = baseXp * xpMult;
      const nextXp = prev.xp + xDelta;
      const updatedStreak = Math.min(config.rules.maxStreakLevel, prev.answerStreak + 1);
      const nextBadges =
        updatedStreak >= 3 && !prev.earnedBadges.includes('streak_x3')
          ? [...prev.earnedBadges, 'streak_x3']
          : prev.earnedBadges;

      return {
        ...prev,
        coins: prev.coins + cDelta,
        xp: nextXp,
        level: computeLevel(nextXp),
        answerStreak: updatedStreak,
        activeDoubleXpRounds: Math.max(0, prev.activeDoubleXpRounds - 1),
        earnedBadges: nextBadges,
      };
    });

    return {
      coinsDelta,
      xpDelta,
      newCoins: projectedCoins,
      newStreak: nextStreak,
    };
  };

  const applyWrongAnswer = (isPractice: boolean) => {
    if (isPractice) {
      return {
        blockedByShield: false,
        coinsDelta: 0,
        newCoins: progress.coins,
      };
    }

    if (progress.hasAuditorShield) {
      setProgress((prev) => ({
        ...prev,
        hasAuditorShield: false,
        ownedItems: {
          ...prev.ownedItems,
          shield: Math.max(0, (prev.ownedItems.shield || 0) - 1),
        },
      }));
      return {
        blockedByShield: true,
        coinsDelta: 0,
        newCoins: progress.coins,
      };
    }

    const penalty = Math.abs(config.rules.wrong); // 150
    const nextCoins = Math.max(config.rules.insolvencyAt, progress.coins - penalty);

    setProgress((prev) => ({
      ...prev,
      coins: Math.max(config.rules.insolvencyAt, prev.coins - penalty),
      answerStreak: 0,
      hearts: Math.max(0, prev.hearts - 1),
    }));

    return {
      blockedByShield: false,
      coinsDelta: -penalty,
      newCoins: nextCoins,
    };
  };

  const takeRescueLoan = () => {
    setProgress((prev) => ({
      ...prev,
      coins: config.rules.restartWithLoan,
      answerStreak: 0,
      hearts: prev.maxHearts,
      loansTaken: prev.loansTaken + 1,
      earnedBadges: prev.earnedBadges.filter((b) => b !== 'loan_free_survivor'),
    }));
  };

  const restoreHearts = () => {
    setProgress((prev) => ({
      ...prev,
      hearts: prev.maxHearts,
    }));
  };

  const completeDistrictRun = (
    nodeId: string,
    patioId: string,
    accuracy: number,
    sessionCoins: number,
    isPractice: boolean
  ) => {
    if (isPractice) {
      return { stars: 0 };
    }
    const stars = computeStarsFromAccuracy(accuracy);
    if (stars < 1) {
      return { stars: 0 };
    }

    setProgress((prev) => {
      const existing = prev.completedNodes[nodeId];
      const nextStars = existing ? Math.max(existing.stars, stars) : stars;
      const nextAcc = existing ? Math.max(existing.bestAccuracy, accuracy) : accuracy;
      const nextScore = existing ? Math.max(existing.bestScore, sessionCoins) : sessionCoins;

      const nextCompleted = {
        ...prev.completedNodes,
        [nodeId]: { stars: nextStars, bestAccuracy: nextAcc, bestScore: nextScore },
      };

      const nextPatios = patioId
        ? {
            ...prev.unlockedPatios,
            [patioId]: Math.max(prev.unlockedPatios[patioId] || 0, stars),
          }
        : prev.unlockedPatios;

      const badges = new Set(prev.earnedBadges);
      badges.add('first_trial');
      if (stars === 3) badges.add('perfect_three');
      if (Object.keys(nextPatios).length >= 3) badges.add('patio_collector');
      if (prev.loansTaken === 0) badges.add('loan_free_survivor');
      if (DISTRICT_NODE_ORDER.every((id) => (nextCompleted[id]?.stars ?? 0) >= 1)) {
        badges.add('full_campaign');
      }

      return {
        ...prev,
        completedNodes: nextCompleted,
        unlockedPatios: nextPatios,
        earnedBadges: Array.from(badges),
      };
    });

    return { stars };
  };

  const buyShopItem = (itemId: string, price: number) => {
    if (progress.coins < price) {
      return { ok: false, reason: 'Need more € for this item!' };
    }
    setProgress((prev) => {
      const nextCoins = prev.coins - price;
      const nextOwned = { ...prev.ownedItems, [itemId]: (prev.ownedItems[itemId] || 0) + 1 };
      let nextHearts = prev.hearts;
      let nextMaxHearts = prev.maxHearts;
      let nextDoubleXp = prev.activeDoubleXpRounds;
      let nextShield = prev.hasAuditorShield;
      let nextXp = prev.xp + 20;

      if (itemId === 'heart') {
        nextMaxHearts = Math.min(5, prev.maxHearts + 1);
        nextHearts = Math.min(nextMaxHearts, prev.hearts + 1);
      } else if (itemId === 'xp') {
        nextDoubleXp = prev.activeDoubleXpRounds + 3;
      } else if (itemId === 'shield') {
        nextShield = true;
      } else if (itemId === 'geranium' || itemId === 'fountain') {
        nextXp += 25;
      }

      return {
        ...prev,
        coins: nextCoins,
        xp: nextXp,
        level: computeLevel(nextXp),
        hearts: nextHearts,
        maxHearts: nextMaxHearts,
        ownedItems: nextOwned,
        activeDoubleXpRounds: nextDoubleXp,
        hasAuditorShield: nextShield,
      };
    });
    return { ok: true };
  };

  const consumeHintItem = (isPractice = false): { ok: boolean; costCoins: number } => {
    if (isPractice) {
      return { ok: true, costCoins: 0 };
    }
    if ((progress.ownedItems.hint || 0) > 0) {
      setProgress((prev) => ({
        ...prev,
        ownedItems: {
          ...prev.ownedItems,
          hint: Math.max(0, (prev.ownedItems.hint || 0) - 1),
        },
      }));
      return { ok: true, costCoins: 0 };
    }
    const hintCost = Math.abs(config.rules.hint);
    if (progress.coins >= hintCost) {
      setProgress((prev) => ({
        ...prev,
        coins: Math.max(0, prev.coins - hintCost),
      }));
      return { ok: true, costCoins: hintCost };
    }
    return { ok: false, costCoins: 0 };
  };

  const upgradePatio = (patioId: string, cost: number): boolean => {
    if (progress.coins < cost) return false;
    setProgress((prev) => {
      const nextXp = prev.xp + 40;
      return {
        ...prev,
        coins: prev.coins - cost,
        xp: nextXp,
        level: computeLevel(nextXp),
        unlockedPatios: {
          ...prev.unlockedPatios,
          [patioId]: (prev.unlockedPatios[patioId] || 1) + 1,
        },
      };
    });
    return true;
  };

  const updateHighScore = (updates: Partial<GameProgressState['highScores']>) => {
    setProgress((prev) => ({
      ...prev,
      highScores: {
        ...prev.highScores,
        ...updates,
      },
    }));
  };

  const markBossDefeated = () => {
    setProgress((prev) => {
      const badges = prev.earnedBadges.includes('auditor_vanquished')
        ? prev.earnedBadges
        : [...prev.earnedBadges, 'auditor_vanquished'];
      return {
        ...prev,
        bossDefeated: true,
        earnedBadges: badges,
        completedNodes: {
          ...prev.completedNodes,
          boss: { stars: 3, bestAccuracy: 1, bestScore: 500 },
        },
      };
    });
  };

  const markArcadeBossDefeated = () => {
    setProgress((prev) => {
      const badges = prev.earnedBadges.includes('arcade_champion')
        ? prev.earnedBadges
        : [...prev.earnedBadges, 'arcade_champion'];
      return {
        ...prev,
        earnedBadges: badges,
        highScores: {
          ...prev.highScores,
          miniGame4Defeated: true,
        },
      };
    });
  };

  const toggleSound = () => {
    setProgress((prev) => ({
      ...prev,
      soundEnabled: !prev.soundEnabled,
    }));
  };

  const toggleFreePracticeMode = () => {
    setProgress((prev) => ({
      ...prev,
      freePracticeMode: !prev.freePracticeMode,
    }));
  };

  const toggleDemoUnlock = () => {
    setProgress((prev) => ({
      ...prev,
      demoUnlock: !prev.demoUnlock,
    }));
  };

  const fullReset = () => {
    const fresh = createFreshProgress();
    setProgress(fresh);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <GameContext.Provider
      value={{
        screen,
        progress,
        totalStars,
        allSixDistrictsCompleted,
        isBossUnlocked,
        isDistrictCampaignUnlocked,
        canEnterDistrict,
        formulaModalOpen,
        setFormulaModalOpen,
        formulaModalTopic,
        openFormulaSheet,
        slideSupportTarget,
        openSlideSupport,
        closeSlideSupport,
        navigate,
        goToTab,
        goBack,
        earnCoinsAndXp,
        applyCorrectAnswer,
        applyWrongAnswer,
        takeRescueLoan,
        restoreHearts,
        completeDistrictRun,
        buyShopItem,
        consumeHintItem,
        upgradePatio,
        updateHighScore,
        markBossDefeated,
        markArcadeBossDefeated,
        toggleSound,
        toggleFreePracticeMode,
        toggleDemoUnlock,
        playSound,
        fullReset,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) {
    throw new Error('useGame must be used inside GameProvider');
  }
  return ctx;
}
