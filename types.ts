export enum GamePhase {
  WELCOME = 'WELCOME',
  LEVEL_SELECT = 'LEVEL_SELECT',
  PLAYING = 'PLAYING',
  LEVEL_COMPLETE = 'LEVEL_COMPLETE',
  GAME_COMPLETE = 'GAME_COMPLETE',
}

export interface QuestionOption {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  title: string;
  description: string;
  codeSnippet?: string; // Optional code block
  options: QuestionOption[];
  correctOptionId: string;
  explanation: string;
  points: number;
  type: 'logic' | 'code' | 'visual' | 'theory';
}

export interface Level {
  id: number;
  title: string;
  subtitle: string;
  storyline: string;
  theme: string;
  requiredScoreToUnlockNext?: number;
  questions: Question[];
}

export interface GameState {
  phase: GamePhase;
  currentLevelId: number;
  currentQuestionIndex: number;
  scores: Record<number, number>; // Level ID -> Score
  unlockedLevels: number[];
  answers: Record<string, string>; // Question ID -> Selected Option ID
}