import test from 'node:test';
import assert from 'node:assert/strict';
import { ACHIEVEMENT_BADGES, INITIAL_PROGRESS_STATE, PYTHON_MODULES } from '../data/modules';
import {
  getDateKey,
  getLast7DaysSeries,
  getModuleProgress,
  getOverallProgress,
  getStreakDays,
  getUnlockedBadges,
  isLessonUnlocked,
  isModuleUnlocked,
  markLessonContentRead,
  submitLessonActivity,
} from './progress';

test('new user starts at 0% progress with zero XP and no completed lessons', () => {
  const progress = getOverallProgress(
    PYTHON_MODULES,
    INITIAL_PROGRESS_STATE.completedLessonIds,
    INITIAL_PROGRESS_STATE.profile.dailyGoalXp,
    INITIAL_PROGRESS_STATE.activityByDate,
  );
  assert.equal(progress.completedLessons, 0);
  assert.equal(progress.completionPct, 0);
  assert.equal(progress.totalXp, 0);
  assert.equal(progress.todayXp, 0);
  assert.equal(progress.streakDays, 0);
  assert.equal(progress.completedModules, 0);
  assert.equal(progress.level, 1);

  const badges = getUnlockedBadges(ACHIEVEMENT_BADGES, 0, 0);
  assert.equal(badges.every((b) => !b.unlocked), true);
});

test('sequential unlocking: only first module and first lesson are available initially', () => {
  assert.equal(isModuleUnlocked(PYTHON_MODULES, 'fundamentos', []), true);
  assert.equal(isModuleUnlocked(PYTHON_MODULES, 'controle-fluxo', []), false);
  assert.equal(isModuleUnlocked(PYTHON_MODULES, 'colecoes', []), false);

  assert.equal(isLessonUnlocked(PYTHON_MODULES, 'fundamentos', 'fund-1', []), true);
  assert.equal(isLessonUnlocked(PYTHON_MODULES, 'fundamentos', 'fund-2', []), false);

  const afterFund1 = ['fund-1'];
  assert.equal(isLessonUnlocked(PYTHON_MODULES, 'fundamentos', 'fund-2', afterFund1), true);
  assert.equal(isLessonUnlocked(PYTHON_MODULES, 'fundamentos', 'fund-3', afterFund1), false);
  assert.equal(isModuleUnlocked(PYTHON_MODULES, 'controle-fluxo', afterFund1), false);

  const afterFundAll = ['fund-1', 'fund-2', 'fund-3', 'fund-4'];
  assert.equal(isModuleUnlocked(PYTHON_MODULES, 'controle-fluxo', afterFundAll), true);
  assert.equal(isModuleUnlocked(PYTHON_MODULES, 'colecoes', afterFundAll), false);

  const lockedStatus = getModuleProgress(PYTHON_MODULES[1], [], PYTHON_MODULES);
  assert.equal(lockedStatus.isUnlocked, false);
  assert.equal(lockedStatus.status, 'Bloqueado');
});

test('lesson cannot be completed without reading content and answering activity correctly', () => {
  const fixedNow = new Date(2026, 11, 25, 14, 0, 0);

  // Attempt before reading content -> rejected
  const beforeRead = submitLessonActivity(
    INITIAL_PROGRESS_STATE,
    PYTHON_MODULES,
    'fundamentos',
    'fund-1',
    1,
    fixedNow,
  );
  assert.equal(beforeRead.accepted, false);
  assert.equal(beforeRead.state.completedLessonIds.length, 0);

  // Read content
  const readState = markLessonContentRead(
    INITIAL_PROGRESS_STATE,
    PYTHON_MODULES,
    'fundamentos',
    'fund-1',
  );
  assert.equal(readState.readLessonIds.includes('fund-1'), true);

  // Wrong answer -> not completed, 0 XP
  const wrongAnswer = submitLessonActivity(
    readState,
    PYTHON_MODULES,
    'fundamentos',
    'fund-1',
    0,
    fixedNow,
  );
  assert.equal(wrongAnswer.accepted, true);
  assert.equal(wrongAnswer.correct, false);
  assert.equal(wrongAnswer.xpAwarded, 0);
  assert.equal(wrongAnswer.state.completedLessonIds.length, 0);

  // Correct answer -> completed, XP awarded for real date
  const rightAnswer = submitLessonActivity(
    wrongAnswer.state,
    PYTHON_MODULES,
    'fundamentos',
    'fund-1',
    1,
    fixedNow,
  );
  assert.equal(rightAnswer.correct, true);
  assert.equal(rightAnswer.xpAwarded, 30);
  assert.equal(rightAnswer.state.completedLessonIds.includes('fund-1'), true);
  assert.equal(rightAnswer.state.activityByDate[getDateKey(fixedNow)], 30);

  // Submitting again does not double-award XP
  const repeat = submitLessonActivity(
    rightAnswer.state,
    PYTHON_MODULES,
    'fundamentos',
    'fund-1',
    1,
    fixedNow,
  );
  assert.equal(repeat.correct, true);
  assert.equal(repeat.alreadyCompleted, true);
  assert.equal(repeat.xpAwarded, 0);
  assert.equal(repeat.state.activityByDate[getDateKey(fixedNow)], 30);
});

test('weekly series and streak derive strictly from real recorded dates', () => {
  const fixedNow = new Date(2026, 11, 25, 14, 0, 0);
  const emptySeries = getLast7DaysSeries({}, fixedNow);
  assert.equal(emptySeries.length, 7);
  assert.equal(emptySeries.every((d) => d.xp === 0), true);
  assert.equal(getStreakDays({}, fixedNow), 0);

  const activity = {
    '2026-12-23': 35,
    '2026-12-24': 40,
    '2026-12-25': 30,
  };
  assert.equal(getStreakDays(activity, fixedNow), 3);
  const filledSeries = getLast7DaysSeries(activity, fixedNow);
  assert.equal(filledSeries[6].xp, 30);
  assert.equal(filledSeries[6].isToday, true);
});
