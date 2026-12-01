export interface GameRulesConfig {
  startingCash: number;
  correct: number;
  streakBonusPerLevel: number;
  maxStreakLevel: number;
  wrong: number;
  hint: number;
  questionsPerLevel: number;
  lives: number;
  bossQuestions: number;
  bossSecondsPerQuestion: number;
  insolvencyAt: number;
  restartWithLoan: number;
  stars: {
    3: number;
    2: number;
    1: number;
  };
}

export interface TopicConfig {
  id: number;
  name: string;
  district: string;
  source: string;
}

export interface CourseFormula {
  topic: number;
  name: string;
  formula: string;
}

export interface CommonMistake {
  value: number;
  feedback: string;
}

export interface CourseQuestionBase {
  id: string;
  topic: number;
  district: string;
  difficulty: 'easy' | 'medium' | 'hard';
  bossPool: boolean;
  scenario: string;
  question: string;
  explanation: string;
  formula: string;
  hint: string;
  source: string;
}

export interface NumericCourseQuestion extends CourseQuestionBase {
  type: 'numeric';
  answer: number;
  unit: string;
  tolerance: number;
  commonMistakes?: CommonMistake[];
}

export interface McqCourseQuestion extends CourseQuestionBase {
  type: 'mcq';
  options: string[];
  answerIndex: number;
  answerText: string;
}

export interface TrueFalseCourseQuestion extends CourseQuestionBase {
  type: 'truefalse';
  answer: boolean;
}

export type CourseQuestion =
  | NumericCourseQuestion
  | McqCourseQuestion
  | TrueFalseCourseQuestion;

export declare const config: {
  game: string;
  rules: GameRulesConfig;
  topics: TopicConfig[];
};

export declare const formulas: CourseFormula[];
export declare const questions: CourseQuestion[];
