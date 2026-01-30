export type ChallengeType = 'DEBUG' | 'POLLUTION' | 'COMPLETE' | 'PREDICT';

export type Language = 'js' | 'py' | 'c';

export interface BaseCodeSnippet {
  id: string;
  name: string;
  challengeType: ChallengeType;
  language: Language;
  difficulty: 'easy' | 'medium' | 'hard';
  hint?: string;
}

export interface DebugCodeSnippet extends BaseCodeSnippet {
  challengeType: 'DEBUG';
  buggyCode: string;
  correctCode: string;
  errorDescription?: string;
}

export interface PollutionCodeSnippet extends BaseCodeSnippet {
  challengeType: 'POLLUTION';
  correctCode: string;
  pollutedCode?: string;
  pollutionLevel?: number; // 0-100，污染程度
}

export interface CompleteCodeSnippet extends BaseCodeSnippet {
  challengeType: 'COMPLETE';
  initialCode: string;
  completeCode: string;
  placeholders: string[]; // 需要填空的位置
}

export interface PredictCodeSnippet extends BaseCodeSnippet {
  challengeType: 'PREDICT';
  code: string;
  expectedOutput: string;
  explanation?: string;
  solutionPattern?: string[]; // 用于关键词匹配的解决方案模式
}

export type CodeSnippet = DebugCodeSnippet | PollutionCodeSnippet | CompleteCodeSnippet | PredictCodeSnippet;

export interface EventChoice {
  text: string;
  effect: {
    sanity?: number;
    score?: number;
    timeBonus?: number;
    penalty?: number;
  };
}

export interface RandomEvent {
  title: string;
  description: string;
  choices: EventChoice[];
}

export type VictoryState = null | 'survived' | 'master' | 'perfectionist';

export interface GameState {
  currentSnippet: CodeSnippet | null;
  userInput: string;
  timeLeft: number;
  sanity: number;
  day: number;
  isActive: boolean;
  displayedCode: string;
  score: number;
}

export interface GameStats {
  totalChallengesCompleted: number;
  averageAccuracy: number;
  averageWPM: number;
  totalScore: number;
  daysSurvived: number;
}
