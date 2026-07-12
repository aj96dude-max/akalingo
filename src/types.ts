export type Language = 'japanese' | 'korean';

export type QuestionType = 'multiple-choice' | 'matching' | 'word-bank';

export interface Option {
  id: string;
  text: string;
  subtext?: string;
  isCorrect: boolean;
}

export interface MultipleChoiceQuestion {
  id: string;
  type: 'multiple-choice';
  prompt: string;
  promptRomaji?: string;
  promptAudioText?: string;
  options: Option[];
  explanation?: string;
}

export interface MatchingPair {
  id: string;
  native: string;
  nativeSubtext?: string;
  meaning: string;
}

export interface MatchingQuestion {
  id: string;
  type: 'matching';
  prompt: string;
  promptRomaji?: string;
  promptAudioText?: string;
  pairs: MatchingPair[];
  explanation?: string;
}

export interface WordBankQuestion {
  id: string;
  type: 'word-bank';
  prompt: string;
  promptRomaji?: string;
  promptAudioText?: string;
  targetSentence: string[];
  wordPool: string[];
  explanation?: string;
}

export type Question = MultipleChoiceQuestion | MatchingQuestion | WordBankQuestion;

export interface LessonNode {
  id: string;
  unit: number;
  unitTitle: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  level: number;
  status: 'locked' | 'active' | 'completed';
  xpReward: number;
  questions: Question[];
}

export interface LeaderboardUser {
  id: string;
  username: string;
  avatar: string;
  xp: number;
  isUser?: boolean;
  rank: number;
  tag?: string;
}

export interface QuestItem {
  id: string;
  title: string;
  description: string;
  progress: number;
  target: number;
  xpReward: number;
  isCompleted: boolean;
  isClaimed: boolean;
}

export interface BadgeItem {
  id: string;
  title: string;
  description: string;
  iconUrl?: string;
  isUnlocked: boolean;
  unlockedDate?: string;
}

export type NavigationTab = 'path' | 'leaderboard' | 'quests' | 'profile';

export interface UserState {
  activeLanguage: Language;
  xp: number;
  streak: number;
  hearts: number;
  maxHearts: number;
  completedLessonIds: Record<Language, string[]>;
  lessonStars: Record<Language, Record<string, number>>;
  dailyQuests: QuestItem[];
  unlockedBadges: BadgeItem[];
}
