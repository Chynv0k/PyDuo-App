import { useEffect, useMemo, useState } from 'react';
import { AppShell } from './components/AppShell';
import { HomeView } from './components/HomeView';
import { IdePreviewView } from './components/IdePreviewView';
import { LearnView } from './components/LearnView';
import { ProfileView } from './components/ProfileView';
import { INITIAL_PROGRESS_STATE, PYTHON_MODULES } from './data/modules';
import type {
  ActivitySubmissionResult,
  AppView,
  UserProgressState,
} from './types/pyduo';
import {
  getOverallProgress,
  isModuleUnlocked,
  markLessonContentRead,
  submitLessonActivity,
  toggleModuleBookmark,
} from './utils/progress';
import {
  clearProgressState,
  loadProgressState,
  saveProgressState,
} from './utils/storage';

function getInitialView(): AppView {
  if (typeof window === 'undefined') {
    return 'home';
  }
  const params = new URLSearchParams(window.location.search);
  if (params.get('autostart') === '1') {
    return 'learn';
  }
  const viewParam = params.get('view');
  if (viewParam === 'learn' || viewParam === 'ide' || viewParam === 'profile') {
    return viewParam;
  }
  return 'home';
}

export default function App() {
  const [activeView, setActiveView] = useState<AppView>(getInitialView);
  const [progressState, setProgressState] =
    useState<UserProgressState>(loadProgressState);
  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(null);

  useEffect(() => {
    saveProgressState(progressState);
  }, [progressState]);

  const overallProgress = useMemo(
    () =>
      getOverallProgress(
        PYTHON_MODULES,
        progressState.completedLessonIds,
        progressState.profile.dailyGoalXp,
        progressState.activityByDate,
      ),
    [
      progressState.completedLessonIds,
      progressState.profile.dailyGoalXp,
      progressState.activityByDate,
    ],
  );

  function handleNavigate(view: AppView) {
    setActiveView(view);
    if (view !== 'learn') {
      setSelectedModuleId(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleOpenModule(moduleId: string) {
    if (
      !isModuleUnlocked(
        PYTHON_MODULES,
        moduleId,
        progressState.completedLessonIds,
      )
    ) {
      return;
    }
    setActiveView('learn');
    setSelectedModuleId(moduleId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleSelectModule(moduleId: string | null) {
    if (
      moduleId &&
      !isModuleUnlocked(
        PYTHON_MODULES,
        moduleId,
        progressState.completedLessonIds,
      )
    ) {
      return;
    }
    setSelectedModuleId(moduleId);
  }

  function handleMarkLessonRead(moduleId: string, lessonId: string) {
    setProgressState((prev) =>
      markLessonContentRead(prev, PYTHON_MODULES, moduleId, lessonId),
    );
  }

  function handleSubmitActivity(
    moduleId: string,
    lessonId: string,
    selectedOptionIndex: number,
  ): ActivitySubmissionResult {
    const result = submitLessonActivity(
      progressState,
      PYTHON_MODULES,
      moduleId,
      lessonId,
      selectedOptionIndex,
    );
    if (result.correct && !result.alreadyCompleted) {
      setProgressState(result.state);
    }
    return result;
  }

  function handleToggleBookmark(moduleId: string) {
    setProgressState((prev) => toggleModuleBookmark(prev, moduleId));
  }

  function handleUpdateProfile(displayName: string, dailyGoalXp: number) {
    setProgressState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        displayName,
        dailyGoalXp,
      },
    }));
  }

  function handleResetProgress() {
    clearProgressState();
    setProgressState(INITIAL_PROGRESS_STATE);
    setSelectedModuleId(null);
  }

  return (
    <AppShell
      activeView={activeView}
      onNavigate={handleNavigate}
      progress={overallProgress}
      displayName={progressState.profile.displayName}
    >
      {activeView === 'home' && (
        <HomeView
          progress={overallProgress}
          completedLessonIds={progressState.completedLessonIds}
          onNavigate={handleNavigate}
          onSelectModule={handleOpenModule}
        />
      )}

      {activeView === 'learn' && (
        <LearnView
          completedLessonIds={progressState.completedLessonIds}
          readLessonIds={progressState.readLessonIds}
          bookmarkedModuleIds={progressState.bookmarkedModuleIds}
          progress={overallProgress}
          selectedModuleId={selectedModuleId}
          onSelectModule={handleSelectModule}
          onMarkLessonRead={handleMarkLessonRead}
          onSubmitActivity={handleSubmitActivity}
          onToggleBookmark={handleToggleBookmark}
        />
      )}

      {activeView === 'ide' && <IdePreviewView />}

      {activeView === 'profile' && (
        <ProfileView
          progressState={progressState}
          progress={overallProgress}
          onUpdateProfile={handleUpdateProfile}
          onResetProgress={handleResetProgress}
          onOpenModule={handleOpenModule}
        />
      )}
    </AppShell>
  );
}
