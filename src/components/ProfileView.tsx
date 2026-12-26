import { useState, type FormEvent } from 'react';
import { Award, Check, Lock, RotateCcw } from 'lucide-react';
import { ACHIEVEMENT_BADGES, INITIAL_PROGRESS_STATE, PYTHON_MODULES } from '../data/modules';
import type { OverallProgress, UserProgressState } from '../types/pyduo';
import {
  getLast7DaysSeries,
  getModuleProgress,
  getUnlockedBadges,
} from '../utils/progress';
import { DuoMascot } from './DuoMascot';

interface ProfileViewProps {
  progressState: UserProgressState;
  progress: OverallProgress;
  onUpdateProfile: (displayName: string, dailyGoalXp: number) => void;
  onResetProgress: () => void;
  onOpenModule: (moduleId: string) => void;
}

export function ProfileView({
  progressState,
  progress,
  onUpdateProfile,
  onResetProgress,
  onOpenModule,
}: ProfileViewProps) {
  const [nameInput, setNameInput] = useState(progressState.profile.displayName);
  const [goalInput, setGoalInput] = useState(progressState.profile.dailyGoalXp);
  const [savedFeedback, setSavedFeedback] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmingReset, setConfirmingReset] = useState(false);

  const weeklySeries = getLast7DaysSeries(progressState.activityByDate);
  const hasAnyWeeklyXp = weeklySeries.some((entry) => entry.xp > 0);
  const maxDailyXp = Math.max(
    ...weeklySeries.map((item) => item.xp),
    progressState.profile.dailyGoalXp,
    100,
  );

  const badges = getUnlockedBadges(
    ACHIEVEMENT_BADGES,
    progress.completedLessons,
    progress.totalXp,
  );

  const ringRadius = 42;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset =
    ringCircumference - (progress.levelProgressPct / 100) * ringCircumference;

  function handleSave(event: FormEvent) {
    event.preventDefault();
    const cleanedName = nameInput.trim();
    if (cleanedName.length < 2) {
      setFormError('Informe um nome com pelo menos 2 caracteres.');
      return;
    }
    setFormError(null);
    onUpdateProfile(cleanedName, goalInput);
    setSavedFeedback(true);
    window.setTimeout(() => setSavedFeedback(false), 2000);
  }

  function handleConfirmReset() {
    onResetProgress();
    setNameInput(INITIAL_PROGRESS_STATE.profile.displayName);
    setGoalInput(INITIAL_PROGRESS_STATE.profile.dailyGoalXp);
    setConfirmingReset(false);
    setFormError(null);
  }

  return (
    <div className="space-y-8">
      {/* Header Identity */}
      <section className="p-6 sm:p-8 rounded-3xl bg-[#10151B] border border-[#1E2833] flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-5 min-w-0">
          <DuoMascot
            variant="avatar"
            className="w-20 h-20 sm:w-24 sm:h-24 border border-[#2A3746] shrink-0"
            alt={`Avatar de ${progressState.profile.displayName}`}
          />
          <div className="min-w-0 space-y-1">
            <p className="text-xs font-medium text-[#34D399]">
              Progresso real salvo neste navegador
            </p>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#EDF2F7] truncate">
              {progressState.profile.displayName}
            </h1>
            <p className="text-sm text-[#9FB0C3]">
              {progressState.profile.handle} · {progress.streakDays}{' '}
              {progress.streakDays === 1 ? 'dia de sequência' : 'dias de sequência'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <svg
            width="104"
            height="104"
            viewBox="0 0 104 104"
            className="-rotate-90 shrink-0"
            role="img"
            aria-label={`Progresso do nível ${progress.level}: ${progress.levelProgressPct}%`}
          >
            <circle
              cx="52"
              cy="52"
              r={ringRadius}
              fill="none"
              stroke="#1C2632"
              strokeWidth="8"
            />
            <circle
              cx="52"
              cy="52"
              r={ringRadius}
              fill="none"
              stroke="#10B981"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={ringCircumference}
              strokeDashoffset={ringOffset}
            />
          </svg>
          <div className="space-y-0.5">
            <p className="text-xs text-[#8FA2B7]">Nível atual</p>
            <p
              className="text-3xl font-semibold text-[#EDF2F7] tabular-nums"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {progress.level}
            </p>
            <p className="text-xs font-mono tabular-nums text-[#34D399]">
              {progress.xpIntoLevel}/{progress.xpPerLevel} XP
            </p>
          </div>
        </div>
      </section>

      {/* Weekly Activity + Profile Preferences */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Real Weekly Chart */}
        <section className="lg:col-span-7 p-6 rounded-2xl bg-[#10151B] border border-[#1E2833] flex flex-col justify-between space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className="text-lg font-semibold text-[#EDF2F7]">
                Atividade dos últimos 7 dias
              </h2>
              <p className="text-xs text-[#8FA2B7] mt-0.5">
                Hoje:{' '}
                <span className="font-mono tabular-nums text-[#CBD5E1]">
                  {progress.todayXp} / {progressState.profile.dailyGoalXp} XP
                </span>
              </p>
            </div>
            <span className="font-mono text-xs tabular-nums text-[#34D399]">
              Total: {progress.totalXp} XP
            </span>
          </div>

          <div
            role="img"
            aria-label="Gráfico de barras de XP real dos últimos 7 dias"
            className="grid grid-cols-7 gap-2.5 sm:gap-4 items-end h-44 pt-4"
          >
            {weeklySeries.map((entry) => {
              const heightPct =
                entry.xp > 0
                  ? Math.max(8, Math.round((entry.xp / maxDailyXp) * 100))
                  : 0;
              return (
                <div
                  key={entry.dateKey}
                  className="flex flex-col items-center gap-2 h-full justify-end"
                >
                  <span className="font-mono text-[11px] tabular-nums text-[#8FA2B7]">
                    {entry.xp}
                  </span>
                  <div className="w-full max-w-[40px] flex-1 bg-[#161E27] rounded-lg flex items-end overflow-hidden">
                    {heightPct > 0 && (
                      <div
                        className={`w-full rounded-lg transition-all duration-200 ${
                          entry.isToday ? 'bg-[#10B981]' : 'bg-[#2C4842]'
                        }`}
                        style={{ height: `${heightPct}%` }}
                      />
                    )}
                  </div>
                  <span
                    className={`text-xs ${
                      entry.isToday ? 'text-[#34D399] font-semibold' : 'text-[#8FA2B7]'
                    }`}
                  >
                    {entry.day}
                  </span>
                </div>
              );
            })}
          </div>

          {!hasAnyWeeklyXp && (
            <p className="text-xs text-[#7E91A6]">
              Nenhuma atividade concluída ainda. Termine uma aula e sua atividade obrigatória para começar a preencher o gráfico.
            </p>
          )}
        </section>

        {/* Edit Profile Preferences */}
        <section className="lg:col-span-5 p-6 rounded-2xl bg-[#10151B] border border-[#1E2833] flex flex-col justify-between">
          <form onSubmit={handleSave} className="space-y-4">
            <h2 className="text-lg font-semibold text-[#EDF2F7]">
              Personalizar perfil
            </h2>

            <div className="space-y-1.5">
              <label htmlFor="profile-name" className="block text-xs font-medium text-[#CBD5E1]">
                Nome exibido
              </label>
              <input
                id="profile-name"
                type="text"
                maxLength={32}
                value={nameInput}
                onChange={(event) => setNameInput(event.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl bg-[#0A0E13] border border-[#1E2833] text-sm text-[#EDF2F7] focus:outline-none focus:border-[#10B981]"
              />
              {formError && (
                <p role="alert" className="text-xs text-[#F87171]">
                  {formError}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="profile-goal" className="block text-xs font-medium text-[#CBD5E1]">
                Meta diária:{' '}
                <span className="font-mono tabular-nums text-[#34D399]">{goalInput} XP</span>
              </label>
              <input
                id="profile-goal"
                type="range"
                min={50}
                max={300}
                step={25}
                value={goalInput}
                onChange={(event) => setGoalInput(Number(event.target.value))}
                className="w-full accent-[#10B981] cursor-pointer"
              />
            </div>

            <button
              type="submit"
              className="w-full min-h-[44px] rounded-xl bg-[#10B981] text-[#052016] text-sm font-semibold hover:bg-[#34D399] transition-colors flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#34D399]"
            >
              {savedFeedback ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Preferências salvas</span>
                </>
              ) : (
                <span>Salvar perfil</span>
              )}
            </button>
          </form>

          <div className="pt-4 mt-5 border-t border-[#1A232D]">
            {confirmingReset ? (
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs text-[#CBD5E1]">Zerar todo o progresso?</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmingReset(false)}
                    className="min-h-[36px] px-3 rounded-lg text-xs text-[#9FB0C3] hover:text-[#EDF2F7] cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmReset}
                    className="min-h-[36px] px-3 rounded-lg bg-[#7F1D1D] text-xs font-medium text-[#FEE2E2] hover:bg-[#991B1B] cursor-pointer"
                  >
                    Confirmar
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmingReset(true)}
                className="inline-flex items-center gap-2 min-h-[38px] text-xs font-medium text-[#9FB0C3] hover:text-[#EDF2F7] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Zerar progresso</span>
              </button>
            )}
          </div>
        </section>
      </div>

      {/* Achievements & Module Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-5 space-y-3">
          <h2 className="text-lg font-semibold text-[#EDF2F7]">
            Conquistas
          </h2>
          <div className="divide-y divide-[#1A232D] rounded-2xl bg-[#10151B] border border-[#1E2833] overflow-hidden">
            {badges.map((badge) => (
              <div key={badge.id} className="p-4 flex items-center gap-3.5">
                <Award
                  className={`w-5 h-5 shrink-0 ${
                    badge.unlocked ? 'text-[#34D399]' : 'text-[#4B5C70]'
                  }`}
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <p
                    className={`text-sm font-medium ${
                      badge.unlocked ? 'text-[#EDF2F7]' : 'text-[#8FA2B7]'
                    }`}
                  >
                    {badge.title}
                  </p>
                  <p className="text-xs text-[#7E91A6]">{badge.requirement}</p>
                </div>
                <span
                  className={`text-xs font-medium shrink-0 ${
                    badge.unlocked ? 'text-[#34D399]' : 'text-[#6F8299]'
                  }`}
                >
                  {badge.unlocked ? 'Liberada' : 'Bloqueada'}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-7 space-y-3">
          <h2 className="text-lg font-semibold text-[#EDF2F7]">
            Avanço por módulo
          </h2>
          <div className="rounded-2xl bg-[#10151B] border border-[#1E2833] overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#1A232D] text-xs text-[#8FA2B7]">
                  <th className="py-3 px-4 font-medium">Módulo</th>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 px-4 font-medium text-right">Aulas</th>
                  <th className="py-3 px-4 font-medium text-right">XP</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1A232D] text-sm">
                {PYTHON_MODULES.map((mod) => {
                  const modProgress = getModuleProgress(
                    mod,
                    progressState.completedLessonIds,
                    PYTHON_MODULES,
                  );
                  return (
                    <tr key={mod.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-3 px-4">
                        {modProgress.isUnlocked ? (
                          <button
                            type="button"
                            onClick={() => onOpenModule(mod.id)}
                            className="text-left font-medium text-[#EDF2F7] hover:text-[#34D399] transition-colors cursor-pointer"
                          >
                            {mod.shortTitle}
                          </button>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 font-medium text-[#6F8299]">
                            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                            {mod.shortTitle}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-xs text-[#9FB0C3] whitespace-nowrap">
                        {modProgress.status}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs tabular-nums text-[#CBD5E1] text-right whitespace-nowrap">
                        {modProgress.completedCount}/{modProgress.totalCount}
                      </td>
                      <td className="py-3 px-4 font-mono text-xs tabular-nums text-[#34D399] text-right whitespace-nowrap">
                        {modProgress.earnedXp}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
