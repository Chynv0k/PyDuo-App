import { INITIAL_PROGRESS_STATE } from '../data/modules';
import type { UserProgressState } from '../types/pyduo';

const STORAGE_KEY = 'pyduo_user_progress_v2';
const LEGACY_DEMO_KEY = 'pyduo_stage1_demo_state_v1';

function sanitizeStringArray(input: unknown): string[] {
  if (!Array.isArray(input)) {
    return [];
  }
  return Array.from(
    new Set(input.filter((item): item is string => typeof item === 'string')),
  );
}

function sanitizeActivityMap(input: unknown): Record<string, number> {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return {};
  }
  const result: Record<string, number> = {};
  for (const [key, value] of Object.entries(input as Record<string, unknown>)) {
    if (
      /^\d{4}-\d{2}-\d{2}$/.test(key) &&
      typeof value === 'number' &&
      Number.isFinite(value) &&
      value > 0
    ) {
      result[key] = Math.round(value);
    }
  }
  return result;
}

export function loadProgressState(): UserProgressState {
  if (typeof window === 'undefined') {
    return INITIAL_PROGRESS_STATE;
  }

  try {
    // Discard old Stage 1 seeded demo state so fake completions never leak in
    window.localStorage.removeItem(LEGACY_DEMO_KEY);

    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return INITIAL_PROGRESS_STATE;
    }

    const parsed = JSON.parse(raw) as Partial<UserProgressState>;
    if (!parsed || typeof parsed !== 'object') {
      return INITIAL_PROGRESS_STATE;
    }

    const completedLessonIds = sanitizeStringArray(parsed.completedLessonIds);
    const readLessonIds = Array.from(
      new Set([
        ...sanitizeStringArray(parsed.readLessonIds),
        ...completedLessonIds,
      ]),
    );

    const rawProfile = parsed.profile;
    const displayName =
      rawProfile &&
      typeof rawProfile.displayName === 'string' &&
      rawProfile.displayName.trim().length >= 2
        ? rawProfile.displayName.trim()
        : INITIAL_PROGRESS_STATE.profile.displayName;

    const dailyGoalXp =
      rawProfile &&
      typeof rawProfile.dailyGoalXp === 'number' &&
      Number.isFinite(rawProfile.dailyGoalXp) &&
      rawProfile.dailyGoalXp >= 50 &&
      rawProfile.dailyGoalXp <= 300
        ? rawProfile.dailyGoalXp
        : INITIAL_PROGRESS_STATE.profile.dailyGoalXp;

    return {
      completedLessonIds,
      readLessonIds,
      bookmarkedModuleIds: sanitizeStringArray(parsed.bookmarkedModuleIds),
      activityByDate: sanitizeActivityMap(parsed.activityByDate),
      profile: {
        displayName,
        handle:
          rawProfile && typeof rawProfile.handle === 'string' && rawProfile.handle.trim()
            ? rawProfile.handle.trim()
            : INITIAL_PROGRESS_STATE.profile.handle,
        role: INITIAL_PROGRESS_STATE.profile.role,
        dailyGoalXp,
      },
    };
  } catch {
    return INITIAL_PROGRESS_STATE;
  }
}

export function saveProgressState(state: UserProgressState): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or restricted browsing mode errors
  }
}

export function clearProgressState(): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    window.localStorage.removeItem(LEGACY_DEMO_KEY);
  } catch {
    // Ignore storage errors
  }
}
