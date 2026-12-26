export type AppView = 'home' | 'learn' | 'ide' | 'profile';

export type SkillLevel = 'Fundamentos' | 'Intermediário' | 'Prática';

export interface LessonActivity {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface LessonContent {
  explanation: string;
  codeExample: string;
  keyPoints: string[];
  activity: LessonActivity;
}

export interface PythonLesson {
  id: string;
  title: string;
  durationMin: number;
  xp: number;
  summary: string;
}

export interface PythonModule {
  id: string;
  order: number;
  title: string;
  shortTitle: string;
  level: SkillLevel;
  description: string;
  estimatedMinutes: number;
  totalXp: number;
  previewCode: string;
  duoTip: string;
  lessons: PythonLesson[];
}

export interface IdeFilePreview {
  id: string;
  fileName: string;
  folder: string;
  concept: string;
  code: string;
  duoExplanation: string;
  highlights: Array<{
    line: number;
    note: string;
  }>;
}

export interface WeeklyActivityDay {
  dateKey: string;
  day: string;
  xp: number;
  isToday: boolean;
}

export interface BadgeItem {
  id: string;
  title: string;
  requirement: string;
  minCompletedLessons: number;
  minXp: number;
}

export interface UserProfile {
  displayName: string;
  handle: string;
  role: string;
  dailyGoalXp: number;
}

export interface UserProgressState {
  completedLessonIds: string[];
  readLessonIds: string[];
  bookmarkedModuleIds: string[];
  activityByDate: Record<string, number>;
  profile: UserProfile;
}

export type ModuleStatus = 'Bloqueado' | 'Disponível' | 'Em andamento' | 'Concluído';

export interface ModuleProgress {
  completedCount: number;
  totalCount: number;
  percentage: number;
  earnedXp: number;
  isUnlocked: boolean;
  status: ModuleStatus;
}

export interface OverallProgress {
  completedLessons: number;
  totalLessons: number;
  completionPct: number;
  totalXp: number;
  maxXp: number;
  todayXp: number;
  streakDays: number;
  level: number;
  xpIntoLevel: number;
  xpPerLevel: number;
  levelProgressPct: number;
  completedModules: number;
  totalModules: number;
  dailyGoalProgressPct: number;
}

export interface ActivitySubmissionResult {
  state: UserProgressState;
  accepted: boolean;
  correct: boolean;
  alreadyCompleted: boolean;
  xpAwarded: number;
  message: string;
}
