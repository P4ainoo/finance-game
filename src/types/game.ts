export type MainTab = 'map' | 'mini-games' | 'patios' | 'leaderboard' | 'profile';

export type ProfileSubView = 'cast' | 'shop' | 'formulas';

export type ActiveScreen =
  | { type: 'splash' }
  | { type: 'tabs'; tab: MainTab; profileSub?: ProfileSubView }
  | { type: 'question'; nodeId: string }
  | { type: 'boss-fight' }
  | { type: 'mini-game-1' }
  | { type: 'mini-game-2' }
  | { type: 'mini-game-3' }
  | { type: 'mini-game-4' };

export interface CampaignNode {
  id: string;
  level: number;
  topicId: number;
  trialLabel: string;
  name: string;
  shortName: string;
  patioId: string;
  description: string;
  icon: string;
  imageUrl: string;
  objectives: [string, string];
  maxStars: number;
  rewardCoins: number;
  isBoss?: boolean;
}

export interface SwipeEventCard {
  id: string;
  category: string;
  text: string;
  answer: 'left' | 'right' | 'up';
  explain: string;
}

export interface BudgetChip {
  id: string;
  label: string;
  amount: number;
  type: 'receipt' | 'payment';
}

export interface NpvYearCard {
  year: 1 | 2 | 3 | 4;
  nominal: number;
}

export interface PatioDistrict {
  id: string;
  topicId: number;
  nodeId: string;
  name: string;
  imageUrl: string;
  weeklyIncome: number;
  bloomLevel: number;
  donaQuote: string;
  lockedQuote: string;
}

export interface ShopItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'powerups' | 'patio';
  icon: string;
  iconBg: string;
  iconColor: string;
  imageUrl?: string;
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  level: number;
  cash: number;
  avatarUrl: string;
  isPlayer?: boolean;
}

export interface DonEuroExpression {
  id: string;
  label: string;
  quote: string;
  imageUrl: string;
}

export interface BadgeDefinition {
  id: string;
  name: string;
  description: string;
  icon: string;
  tone: 'gold' | 'emerald' | 'cobalt' | 'crimson';
}

export interface GameProgressState {
  coins: number;
  xp: number;
  level: number;
  hearts: number;
  maxHearts: number;
  answerStreak: number;
  streakDays: number;
  lastActiveDate: string;
  loansTaken: number;
  freePracticeMode: boolean;
  demoUnlock: boolean;
  soundEnabled: boolean;
  completedNodes: Record<string, { stars: number; bestAccuracy: number; bestScore: number }>;
  unlockedPatios: Record<string, number>; // patioId -> bloomLevel
  ownedItems: Record<string, number>; // itemId -> count
  earnedBadges: string[];
  activeDoubleXpRounds: number;
  hasAuditorShield: boolean;
  bossDefeated: boolean;
  highScores: {
    miniGame1: number;
    miniGame2BestSurplus: number;
    miniGame3BestBalance: number;
    miniGame4Defeated: boolean;
  };
}
