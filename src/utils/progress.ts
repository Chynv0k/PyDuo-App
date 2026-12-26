import { LESSON_CONTENTS } from '../data/lessonContents';
import type {
  ActivitySubmissionResult,
  BadgeItem,
  ModuleProgress,
  OverallProgress,
  PythonModule,
  SkillLevel,
  UserProgressState,
  WeeklyActivityDay,
} from '../types/pyduo';

export const XP_PER_LEVEL = 250;

const WEEKDAY_LABELS_PT = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

export function getDateKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function isModuleUnlocked(
  modules: PythonModule[],
  moduleId: string,
  completedLessonIds: string[],
): boolean {
  const sorted = [...modules].sort((a, b) => a.order - b.order);
  const index = sorted.findIndex((mod) => mod.id === moduleId);
  if (index === -1) {
    return false;
  }
  if (index === 0) {
    return true;
  }
  const previousModule = sorted[index - 1];
  const completedSet = new Set(completedLessonIds);
  return previousModule.lessons.every((lesson) => completedSet.has(lesson.id));
}

export function isLessonUnlocked(
  modules: PythonModule[],
  moduleId: string,
  lessonId: string,
  completedLessonIds: string[],
): boolean {
  if (!isModuleUnlocked(modules, moduleId, completedLessonIds)) {
    return false;
  }
  const mod = modules.find((item) => item.id === moduleId);
  if (!mod) {
    return false;
  }
  const lessonIndex = mod.lessons.findIndex((item) => item.id === lessonId);
  if (lessonIndex === -1) {
    return false;
  }
  if (lessonIndex === 0) {
    return true;
  }
  const completedSet = new Set(completedLessonIds);
  if (completedSet.has(lessonId)) {
    return true;
  }
  return completedSet.has(mod.lessons[lessonIndex - 1].id);
}

export function getModuleProgress(
  module: PythonModule,
  completedLessonIds: string[],
  allModules?: PythonModule[],
): ModuleProgress {
  const completedSet = new Set(completedLessonIds);
  const completedLessons = module.lessons.filter((lesson) =>
    completedSet.has(lesson.id),
  );
  const totalCount = module.lessons.length;
  const completedCount = completedLessons.length;
  const earnedXp = completedLessons.reduce((sum, lesson) => sum + lesson.xp, 0);
  const percentage =
    totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  const unlocked = allModules
    ? isModuleUnlocked(allModules, module.id, completedLessonIds)
    : true;

  let status: ModuleProgress['status'] = unlocked ? 'Disponível' : 'Bloqueado';
  if (completedCount >= totalCount && totalCount > 0) {
    status = 'Concluído';
  } else if (completedCount > 0) {
    status = 'Em andamento';
  }

  return {
    completedCount,
    totalCount,
    percentage,
    earnedXp,
    isUnlocked: unlocked,
    status,
  };
}

export function getStreakDays(
  activityByDate: Record<string, number>,
  now: Date = new Date(),
): number {
  const cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const todayKey = getDateKey(cursor);

  if ((activityByDate[todayKey] ?? 0) <= 0) {
    cursor.setDate(cursor.getDate() - 1);
    if ((activityByDate[getDateKey(cursor)] ?? 0) <= 0) {
      return 0;
    }
  }

  let streak = 0;
  while ((activityByDate[getDateKey(cursor)] ?? 0) > 0) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function getLast7DaysSeries(
  activityByDate: Record<string, number>,
  now: Date = new Date(),
): WeeklyActivityDay[] {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const todayKey = getDateKey(today);
  const series: WeeklyActivityDay[] = [];

  for (let offset = 6; offset >= 0; offset -= 1) {
    const dayDate = new Date(today);
    dayDate.setDate(today.getDate() - offset);
    const key = getDateKey(dayDate);
    series.push({
      dateKey: key,
      day: WEEKDAY_LABELS_PT[dayDate.getDay()],
      xp: Math.max(0, activityByDate[key] ?? 0),
      isToday: key === todayKey,
    });
  }

  return series;
}

export function getOverallProgress(
  modules: PythonModule[],
  completedLessonIds: string[],
  dailyGoalXp: number,
  activityByDate: Record<string, number> = {},
  now: Date = new Date(),
): OverallProgress {
  const completedSet = new Set(completedLessonIds);
  let completedLessons = 0;
  let totalLessons = 0;
  let totalXp = 0;
  let maxXp = 0;
  let completedModules = 0;

  for (const mod of modules) {
    totalLessons += mod.lessons.length;
    let modCompleted = 0;
    for (const lesson of mod.lessons) {
      maxXp += lesson.xp;
      if (completedSet.has(lesson.id)) {
        completedLessons += 1;
        modCompleted += 1;
        totalXp += lesson.xp;
      }
    }
    if (mod.lessons.length > 0 && modCompleted === mod.lessons.length) {
      completedModules += 1;
    }
  }

  const completionPct =
    totalLessons === 0 ? 0 : Math.round((completedLessons / totalLessons) * 100);
  const level = Math.floor(totalXp / XP_PER_LEVEL) + 1;
  const xpIntoLevel = totalXp % XP_PER_LEVEL;
  const levelProgressPct = Math.round((xpIntoLevel / XP_PER_LEVEL) * 100);
  const todayXp = Math.max(0, activityByDate[getDateKey(now)] ?? 0);
  const safeGoal = Math.max(dailyGoalXp, 1);
  const dailyGoalProgressPct = Math.min(
    100,
    Math.round((todayXp / safeGoal) * 100),
  );
  const streakDays = getStreakDays(activityByDate, now);

  return {
    completedLessons,
    totalLessons,
    completionPct,
    totalXp,
    maxXp,
    todayXp,
    streakDays,
    level,
    xpIntoLevel,
    xpPerLevel: XP_PER_LEVEL,
    levelProgressPct,
    completedModules,
    totalModules: modules.length,
    dailyGoalProgressPct,
  };
}

export function filterModules(
  modules: PythonModule[],
  levelFilter: 'Todos' | SkillLevel,
  query: string,
  bookmarkedIds?: string[],
  onlyBookmarked = false,
): PythonModule[] {
  const normalized = query.trim().toLowerCase();
  const bookmarkSet = new Set(bookmarkedIds ?? []);

  return modules.filter((mod) => {
    if (levelFilter !== 'Todos' && mod.level !== levelFilter) {
      return false;
    }
    if (onlyBookmarked && !bookmarkSet.has(mod.id)) {
      return false;
    }
    if (!normalized) {
      return true;
    }
    const haystack = [
      mod.title,
      mod.description,
      mod.level,
      ...mod.lessons.map((l) => l.title),
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(normalized);
  });
}

export function markLessonContentRead(
  state: UserProgressState,
  modules: PythonModule[],
  moduleId: string,
  lessonId: string,
): UserProgressState {
  if (!isLessonUnlocked(modules, moduleId, lessonId, state.completedLessonIds)) {
    return state;
  }
  if (state.readLessonIds.includes(lessonId)) {
    return state;
  }
  return {
    ...state,
    readLessonIds: [...state.readLessonIds, lessonId],
  };
}

export function submitLessonActivity(
  state: UserProgressState,
  modules: PythonModule[],
  moduleId: string,
  lessonId: string,
  selectedOptionIndex: number,
  now: Date = new Date(),
): ActivitySubmissionResult {
  const mod = modules.find((item) => item.id === moduleId);
  const lesson = mod?.lessons.find((item) => item.id === lessonId);
  const content = LESSON_CONTENTS[lessonId];

  if (!mod || !lesson || !content) {
    return {
      state,
      accepted: false,
      correct: false,
      alreadyCompleted: false,
      xpAwarded: 0,
      message: 'Aula ou atividade não encontrada.',
    };
  }

  if (!isLessonUnlocked(modules, moduleId, lessonId, state.completedLessonIds)) {
    return {
      state,
      accepted: false,
      correct: false,
      alreadyCompleted: false,
      xpAwarded: 0,
      message: 'Conclua as aulas anteriores para desbloquear esta atividade.',
    };
  }

  if (!state.readLessonIds.includes(lessonId)) {
    return {
      state,
      accepted: false,
      correct: false,
      alreadyCompleted: false,
      xpAwarded: 0,
      message: 'Leia o conteúdo da aula antes de responder à atividade obrigatória.',
    };
  }

  if (selectedOptionIndex !== content.activity.correctIndex) {
    return {
      state,
      accepted: true,
      correct: false,
      alreadyCompleted: state.completedLessonIds.includes(lessonId),
      xpAwarded: 0,
      message: 'Resposta incorreta. Revise o conteúdo e tente novamente.',
    };
  }

  if (state.completedLessonIds.includes(lessonId)) {
    return {
      state,
      accepted: true,
      correct: true,
      alreadyCompleted: true,
      xpAwarded: 0,
      message: content.activity.explanation,
    };
  }

  const todayKey = getDateKey(now);
  const nextActivityByDate = {
    ...state.activityByDate,
    [todayKey]: (state.activityByDate[todayKey] ?? 0) + lesson.xp,
  };

  return {
    state: {
      ...state,
      completedLessonIds: [...state.completedLessonIds, lessonId],
      activityByDate: nextActivityByDate,
    },
    accepted: true,
    correct: true,
    alreadyCompleted: false,
    xpAwarded: lesson.xp,
    message: content.activity.explanation,
  };
}

export function toggleModuleBookmark(
  state: UserProgressState,
  moduleId: string,
): UserProgressState {
  const exists = state.bookmarkedModuleIds.includes(moduleId);
  const bookmarkedModuleIds = exists
    ? state.bookmarkedModuleIds.filter((id) => id !== moduleId)
    : [...state.bookmarkedModuleIds, moduleId];

  return {
    ...state,
    bookmarkedModuleIds,
  };
}

export function getUnlockedBadges(
  badges: BadgeItem[],
  completedLessons: number,
  totalXp: number,
): Array<BadgeItem & { unlocked: boolean }> {
  return badges.map((badge) => ({
    ...badge,
    unlocked:
      completedLessons >= badge.minCompletedLessons && totalXp >= badge.minXp,
  }));
}
