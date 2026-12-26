import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ChevronRight,
  Circle,
  Lock,
  Search,
  X,
} from 'lucide-react';
import { LESSON_CONTENTS } from '../data/lessonContents';
import { PYTHON_MODULES } from '../data/modules';
import type {
  ActivitySubmissionResult,
  OverallProgress,
  PythonModule,
  SkillLevel,
} from '../types/pyduo';
import {
  filterModules,
  getModuleProgress,
  isLessonUnlocked,
} from '../utils/progress';
import { CodeSnippet } from './CodeSnippet';
import { DuoMascot } from './DuoMascot';

interface LearnViewProps {
  completedLessonIds: string[];
  readLessonIds: string[];
  bookmarkedModuleIds: string[];
  progress: OverallProgress;
  selectedModuleId: string | null;
  onSelectModule: (moduleId: string | null) => void;
  onMarkLessonRead: (moduleId: string, lessonId: string) => void;
  onSubmitActivity: (
    moduleId: string,
    lessonId: string,
    selectedOptionIndex: number,
  ) => ActivitySubmissionResult;
  onToggleBookmark: (moduleId: string) => void;
}

const LEVELS: Array<'Todos' | SkillLevel> = [
  'Todos',
  'Fundamentos',
  'Intermediário',
  'Prática',
];

export function LearnView({
  completedLessonIds,
  readLessonIds,
  bookmarkedModuleIds,
  progress,
  selectedModuleId,
  onSelectModule,
  onMarkLessonRead,
  onSubmitActivity,
  onToggleBookmark,
}: LearnViewProps) {
  const [levelFilter, setLevelFilter] = useState<'Todos' | SkillLevel>('Todos');
  const [query, setQuery] = useState('');
  const [onlyBookmarked, setOnlyBookmarked] = useState(false);

  // Active lesson player inside the module modal
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [lessonStep, setLessonStep] = useState<'content' | 'activity'>('content');
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{
    correct: boolean;
    message: string;
    xpAwarded: number;
    alreadyCompleted: boolean;
  } | null>(null);

  const filteredModules = filterModules(
    PYTHON_MODULES,
    levelFilter,
    query,
    bookmarkedModuleIds,
    onlyBookmarked,
  );

  const activeModule: PythonModule | null =
    PYTHON_MODULES.find((mod) => mod.id === selectedModuleId) ?? null;

  const activeModuleProgress = activeModule
    ? getModuleProgress(activeModule, completedLessonIds, PYTHON_MODULES)
    : null;

  const activeLesson =
    activeModule && activeLessonId
      ? activeModule.lessons.find((l) => l.id === activeLessonId) ?? null
      : null;

  const activeLessonContent = activeLesson
    ? LESSON_CONTENTS[activeLesson.id] ?? null
    : null;

  useEffect(() => {
    setActiveLessonId(null);
    setLessonStep('content');
    setSelectedOption(null);
    setFeedback(null);
  }, [selectedModuleId]);

  useEffect(() => {
    if (!activeModule) {
      return;
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        if (activeLessonId) {
          setActiveLessonId(null);
        } else {
          onSelectModule(null);
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModule, activeLessonId, onSelectModule]);

  function openLesson(lessonId: string) {
    setActiveLessonId(lessonId);
    setLessonStep('content');
    setSelectedOption(null);
    setFeedback(null);
  }

  function handleAdvanceToActivity() {
    if (!activeModule || !activeLesson) {
      return;
    }
    onMarkLessonRead(activeModule.id, activeLesson.id);
    setLessonStep('activity');
    setFeedback(null);
  }

  function handleVerifyActivity() {
    if (!activeModule || !activeLesson || selectedOption === null) {
      return;
    }
    const result = onSubmitActivity(
      activeModule.id,
      activeLesson.id,
      selectedOption,
    );
    setFeedback({
      correct: result.correct,
      message: result.message,
      xpAwarded: result.xpAwarded,
      alreadyCompleted: result.alreadyCompleted,
    });
  }

  function getNextLessonId(): string | null {
    if (!activeModule || !activeLesson) {
      return null;
    }
    const idx = activeModule.lessons.findIndex((l) => l.id === activeLesson.id);
    if (idx === -1 || idx + 1 >= activeModule.lessons.length) {
      return null;
    }
    return activeModule.lessons[idx + 1].id;
  }

  function getPreviousModuleTitle(order: number): string | null {
    const prev = PYTHON_MODULES.find((mod) => mod.order === order - 1);
    return prev ? prev.shortTitle : null;
  }

  return (
    <div className="space-y-8">
      {/* Header & Real Overall Progress */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-semibold tracking-tight text-[#EDF2F7]">
            Trilha de Python
          </h1>
          <p className="text-sm text-[#9FB0C3] max-w-[60ch]">
            Os módulos são desbloqueados em sequência. Cada aula só é concluída após ler o conteúdo e acertar a atividade obrigatória.
          </p>
        </div>

        <div className="w-full md:w-72 p-4 rounded-2xl bg-[#10151B] border border-[#1E2833] space-y-2.5 shrink-0">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#9FB0C3]">Progresso total</span>
            <span className="font-mono tabular-nums text-[#34D399] font-medium">
              {progress.completionPct}% · {progress.completedLessons}/{progress.totalLessons}
            </span>
          </div>
          <div className="h-2 rounded-full bg-[#1C2632] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#10B981] transition-all duration-200"
              style={{ width: `${progress.completionPct}%` }}
            />
          </div>
          <p className="text-xs text-[#8093A8] tabular-nums whitespace-nowrap">
            {progress.totalXp} / {progress.maxXp} XP · {progress.completedModules} de {progress.totalModules} completos
          </p>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div
          role="group"
          aria-label="Filtrar módulos por nível"
          className="grid grid-cols-4 sm:flex sm:items-center gap-1 p-1 rounded-xl bg-[#10151B] border border-[#1E2833]"
        >
          {LEVELS.map((level) => {
            const isActive = levelFilter === level;
            return (
              <button
                key={level}
                type="button"
                aria-pressed={isActive}
                onClick={() => setLevelFilter(level)}
                className={`min-h-[38px] px-1.5 sm:px-3.5 rounded-lg text-[11px] sm:text-xs font-medium transition-colors cursor-pointer whitespace-nowrap text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981] ${
                  isActive
                    ? 'bg-[#1A242F] text-[#EDF2F7]'
                    : 'text-[#8FA2B7] hover:text-[#EDF2F7]'
                }`}
              >
                {level}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          <div className="relative flex-1 sm:w-64">
            <Search
              className="w-4 h-4 text-[#6F8299] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <label htmlFor="module-search" className="sr-only">
              Buscar módulos ou aulas
            </label>
            <input
              id="module-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar módulo ou aula..."
              className="w-full min-h-[42px] pl-10 pr-3.5 rounded-xl bg-[#10151B] border border-[#1E2833] text-sm text-[#EDF2F7] placeholder:text-[#6F8299] focus:outline-none focus:border-[#10B981] transition-colors"
            />
          </div>

          <button
            type="button"
            aria-pressed={onlyBookmarked}
            onClick={() => setOnlyBookmarked((prev) => !prev)}
            className={`inline-flex items-center justify-center gap-2 min-h-[42px] px-4 rounded-xl border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981] ${
              onlyBookmarked
                ? 'bg-[#10B981]/14 border-[#10B981]/40 text-[#34D399]'
                : 'bg-[#10151B] border-[#1E2833] text-[#9FB0C3] hover:text-[#EDF2F7] hover:border-[#2A3746]'
            }`}
          >
            <Bookmark
              className="w-3.5 h-3.5"
              fill={onlyBookmarked ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
            <span>Salvos ({bookmarkedModuleIds.length})</span>
          </button>
        </div>
      </div>

      {/* Module Grid */}
      {filteredModules.length === 0 ? (
        <div className="p-10 rounded-2xl bg-[#10151B] border border-[#1E2833] text-center space-y-4">
          <p className="text-base font-medium text-[#EDF2F7]">
            Nenhum módulo encontrado para os filtros atuais.
          </p>
          <p className="text-sm text-[#8FA2B7]">
            Limpe a busca ou exiba todos os níveis para visualizar a trilha completa.
          </p>
          <button
            type="button"
            onClick={() => {
              setLevelFilter('Todos');
              setQuery('');
              setOnlyBookmarked(false);
            }}
            className="min-h-[42px] px-4 rounded-xl bg-[#1A242F] text-sm font-medium text-[#EDF2F7] hover:bg-[#23303E] transition-colors cursor-pointer"
          >
            Limpar filtros
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filteredModules.map((mod) => {
            const modProgress = getModuleProgress(
              mod,
              completedLessonIds,
              PYTHON_MODULES,
            );
            const isBookmarked = bookmarkedModuleIds.includes(mod.id);
            const previousName = getPreviousModuleTitle(mod.order);

            const statusColor =
              modProgress.status === 'Concluído'
                ? 'text-[#34D399]'
                : modProgress.status === 'Em andamento'
                  ? 'text-[#38BDF8]'
                  : modProgress.status === 'Disponível'
                    ? 'text-[#CBD5E1]'
                    : 'text-[#6F8299]';

            return (
              <article
                key={mod.id}
                className={`flex flex-col p-6 rounded-2xl border transition-colors ${
                  modProgress.isUnlocked
                    ? 'bg-[#10151B] border-[#1E2833] hover:border-[#2A3746]'
                    : 'bg-[#0C1015] border-[#171F28] opacity-85'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <p className="text-xs text-[#8FA2B7]">
                    {mod.level} · {mod.estimatedMinutes} min · {mod.totalXp} XP
                  </p>
                  <button
                    type="button"
                    aria-label={
                      isBookmarked
                        ? `Remover ${mod.shortTitle} dos salvos`
                        : `Salvar módulo ${mod.shortTitle}`
                    }
                    aria-pressed={isBookmarked}
                    onClick={() => onToggleBookmark(mod.id)}
                    className={`min-w-[36px] min-h-[36px] -mt-1.5 -mr-1.5 rounded-lg flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981] ${
                      isBookmarked
                        ? 'text-[#34D399] hover:bg-[#10B981]/10'
                        : 'text-[#6F8299] hover:text-[#EDF2F7] hover:bg-[#18212B]'
                    }`}
                  >
                    <Bookmark
                      className="w-4 h-4"
                      fill={isBookmarked ? 'currentColor' : 'none'}
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <h2
                  className={`text-lg font-semibold leading-snug mb-2 ${
                    modProgress.isUnlocked ? 'text-[#EDF2F7]' : 'text-[#9FB0C3]'
                  }`}
                >
                  {mod.title}
                </h2>
                <p className="text-sm leading-relaxed text-[#8FA2B7] flex-1 mb-5">
                  {mod.description}
                </p>

                <div className="space-y-3 pt-4 border-t border-[#1A232D]">
                  <div className="flex items-center justify-between text-xs">
                    <span className={`font-medium inline-flex items-center gap-1.5 ${statusColor}`}>
                      {!modProgress.isUnlocked && (
                        <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      {modProgress.status}
                    </span>
                    <span className="font-mono tabular-nums text-[#CBD5E1]">
                      {modProgress.completedCount}/{modProgress.totalCount} · {modProgress.percentage}%
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-[#1C2632] overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-200 ${
                        modProgress.status === 'Concluído'
                          ? 'bg-[#10B981]'
                          : modProgress.status === 'Em andamento'
                            ? 'bg-[#38BDF8]'
                            : 'bg-[#2A3746]'
                      }`}
                      style={{ width: `${modProgress.percentage}%` }}
                    />
                  </div>

                  {modProgress.isUnlocked ? (
                    <button
                      type="button"
                      aria-label={`Abrir módulo ${mod.title}`}
                      onClick={() => onSelectModule(mod.id)}
                      className={`w-full min-h-[42px] mt-1 px-4 rounded-xl text-sm font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981] ${
                        modProgress.status === 'Disponível'
                          ? 'bg-[#10B981] text-[#052016] font-semibold hover:bg-[#34D399]'
                          : 'bg-[#151D26] border border-[#24303E] text-[#EDF2F7] hover:bg-[#1C2632] hover:border-[#334457]'
                      }`}
                    >
                      {modProgress.status === 'Concluído'
                        ? 'Revisar módulo'
                        : modProgress.status === 'Em andamento'
                          ? 'Continuar módulo'
                          : 'Começar módulo'}
                    </button>
                  ) : (
                    <div className="min-h-[42px] mt-1 px-3 py-2 rounded-xl bg-[#10151B] border border-[#1B2430] flex items-center justify-center gap-2 text-xs text-[#7E91A6] text-center">
                      <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>
                        Conclua {previousName ?? 'o módulo anterior'} para liberar
                      </span>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Module Overview & Lesson Activity Player Dialog */}
      {activeModule && activeModuleProgress && (
        <div
          className="fixed inset-0 z-50 flex items-end lg:items-center justify-center bg-black/75 backdrop-blur-sm p-0 lg:p-6"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              onSelectModule(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="module-dialog-title"
            className="w-full lg:max-w-3xl max-h-[92vh] bg-[#0D1218] border-t lg:border border-[#24303E] rounded-t-3xl lg:rounded-3xl flex flex-col overflow-hidden"
          >
            {/* Dialog Header */}
            <div className="px-5 sm:px-7 py-5 border-b border-[#1A232D] flex items-start justify-between gap-4 shrink-0">
              <div className="space-y-1 min-w-0">
                {activeLesson ? (
                  <button
                    type="button"
                    onClick={() => setActiveLessonId(null)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#34D399] hover:text-[#6EE7B7] mb-1 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Voltar para {activeModule.shortTitle}</span>
                  </button>
                ) : (
                  <p className="text-xs text-[#34D399] font-medium tabular-nums">
                    {activeModule.level} · {activeModuleProgress.completedCount}/{activeModuleProgress.totalCount} concluídas · {activeModule.totalXp} XP
                  </p>
                )}
                <h2
                  id="module-dialog-title"
                  className="text-xl sm:text-2xl font-semibold text-[#EDF2F7]"
                >
                  {activeLesson ? activeLesson.title : activeModule.title}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Fechar módulo"
                onClick={() => onSelectModule(null)}
                className="min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center text-[#9FB0C3] hover:text-[#EDF2F7] hover:bg-[#19222C] transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Dialog Body */}
            <div className="overflow-y-auto px-5 sm:px-7 py-6 space-y-6">
              {!activeModuleProgress.isUnlocked ? (
                <div className="p-6 rounded-2xl bg-[#10151B] border border-[#1E2833] text-center space-y-3">
                  <Lock className="w-6 h-6 text-[#6F8299] mx-auto" aria-hidden="true" />
                  <p className="text-base font-medium text-[#EDF2F7]">
                    Módulo bloqueado
                  </p>
                  <p className="text-sm text-[#9FB0C3]">
                    Conclua todas as aulas e atividades do módulo anterior para desbloquear este conteúdo.
                  </p>
                </div>
              ) : activeLesson && activeLessonContent ? (
                /* Lesson Player (Step 1: Reading Content -> Step 2: Mandatory Activity) */
                <div className="space-y-6">
                  {/* Step Selector */}
                  <div
                    role="tablist"
                    aria-label="Etapas da aula"
                    className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#0A0E13] border border-[#1E2833]"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={lessonStep === 'content'}
                      onClick={() => setLessonStep('content')}
                      className={`min-h-[40px] px-3 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        lessonStep === 'content'
                          ? 'bg-[#1A242F] text-[#EDF2F7]'
                          : 'text-[#8FA2B7] hover:text-[#EDF2F7]'
                      }`}
                    >
                      1. Conteúdo da aula
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={lessonStep === 'activity'}
                      disabled={!readLessonIds.includes(activeLesson.id)}
                      onClick={() => {
                        if (readLessonIds.includes(activeLesson.id)) {
                          setLessonStep('activity');
                        }
                      }}
                      className={`min-h-[40px] px-3 rounded-lg text-xs font-medium transition-colors whitespace-nowrap flex items-center justify-center gap-1.5 ${
                        lessonStep === 'activity'
                          ? 'bg-[#1A242F] text-[#EDF2F7] cursor-pointer'
                          : readLessonIds.includes(activeLesson.id)
                            ? 'text-[#34D399] hover:text-[#6EE7B7] cursor-pointer'
                            : 'text-[#52647A] cursor-not-allowed'
                      }`}
                    >
                      {!readLessonIds.includes(activeLesson.id) && (
                        <Lock className="w-3 h-3" aria-hidden="true" />
                      )}
                      <span>2. Atividade obrigatória</span>
                    </button>
                  </div>

                  {lessonStep === 'content' ? (
                    <div className="space-y-5">
                      <p className="text-[15px] leading-relaxed text-[#CBD5E1]">
                        {activeLessonContent.explanation}
                      </p>

                      <CodeSnippet
                        title={`${activeLesson.id}.py`}
                        code={activeLessonContent.codeExample}
                      />

                      <div className="p-4 rounded-2xl bg-[#10151B] border border-[#1E2833] space-y-2.5">
                        <p className="text-xs font-semibold text-[#34D399]">
                          Pontos-chave
                        </p>
                        <ul className="space-y-2 text-sm text-[#B6C5D6] list-disc pl-5">
                          {activeLessonContent.keyPoints.map((point) => (
                            <li key={point} className="leading-relaxed">
                              {point}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                        <span className="text-xs text-[#8FA2B7] tabular-nums">
                          Recompensa ao concluir: +{activeLesson.xp} XP
                        </span>
                        <button
                          type="button"
                          onClick={handleAdvanceToActivity}
                          className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-xl bg-[#10B981] text-[#052016] text-sm font-semibold hover:bg-[#34D399] transition-colors cursor-pointer"
                        >
                          <span>Concluir leitura e ir para atividade</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* Step 2: Mandatory Activity */
                    <div className="space-y-5">
                      <div className="space-y-1.5">
                        <p className="text-xs font-medium text-[#38BDF8]">
                          Atividade obrigatória · Acerte para concluir a aula
                        </p>
                        <h3 className="text-lg font-semibold text-[#EDF2F7] leading-snug">
                          {activeLessonContent.activity.prompt}
                        </h3>
                      </div>

                      <fieldset className="space-y-2.5">
                        <legend className="sr-only">Escolha uma resposta</legend>
                        {activeLessonContent.activity.options.map((option, idx) => {
                          const isSelected = selectedOption === idx;
                          return (
                            <button
                              key={option}
                              type="button"
                              aria-pressed={isSelected}
                              disabled={feedback?.correct === true}
                              onClick={() => {
                                setSelectedOption(idx);
                                if (feedback && !feedback.correct) {
                                  setFeedback(null);
                                }
                              }}
                              className={`w-full min-h-[52px] px-4 py-3 rounded-xl border text-left text-sm transition-colors flex items-center gap-3 ${
                                isSelected
                                  ? 'bg-[#10B981]/14 border-[#10B981]/60 text-[#EDF2F7]'
                                  : 'bg-[#10151B] border-[#1E2833] text-[#CBD5E1] hover:border-[#2E3D4E]'
                              } ${feedback?.correct ? 'cursor-default' : 'cursor-pointer'}`}
                            >
                              <span
                                className={`w-5 h-5 rounded-full border flex items-center justify-center text-[11px] font-mono shrink-0 ${
                                  isSelected
                                    ? 'border-[#34D399] text-[#34D399]'
                                    : 'border-[#4B5C70] text-[#8FA2B7]'
                                }`}
                              >
                                {String.fromCharCode(65 + idx)}
                              </span>
                              <span className="font-mono text-[13px]">{option}</span>
                            </button>
                          );
                        })}
                      </fieldset>

                      {feedback && (
                        <div
                          role={feedback.correct ? 'status' : 'alert'}
                          className={`p-4 rounded-2xl border flex items-start gap-3.5 ${
                            feedback.correct
                              ? 'bg-[#10B981]/10 border-[#10B981]/40'
                              : 'bg-[#7F1D1D]/25 border-[#991B1B]/60'
                          }`}
                        >
                          <DuoMascot
                            variant="compact"
                            className="w-10 h-10 border border-[#24303E] shrink-0"
                            alt="DUO"
                          />
                          <div className="space-y-1 min-w-0">
                            <p
                              className={`text-xs font-semibold ${
                                feedback.correct ? 'text-[#34D399]' : 'text-[#FCA5A5]'
                              }`}
                            >
                              {feedback.correct
                                ? feedback.alreadyCompleted
                                  ? 'Resposta correta · Aula já concluída'
                                  : `Aula concluída · +${feedback.xpAwarded} XP registrados`
                                : 'Ainda não é essa opção'}
                            </p>
                            <p className="text-sm leading-relaxed text-[#E2E8F0]">
                              {feedback.message}
                            </p>
                          </div>
                        </div>
                      )}

                      <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
                        {feedback?.correct ? (
                          (() => {
                            const nextId = getNextLessonId();
                            return nextId ? (
                              <button
                                type="button"
                                onClick={() => openLesson(nextId)}
                                className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-xl bg-[#10B981] text-[#052016] text-sm font-semibold hover:bg-[#34D399] transition-colors cursor-pointer"
                              >
                                <span>Ir para próxima aula</span>
                                <ArrowRight className="w-4 h-4" aria-hidden="true" />
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setActiveLessonId(null)}
                                className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-xl bg-[#10B981] text-[#052016] text-sm font-semibold hover:bg-[#34D399] transition-colors cursor-pointer"
                              >
                                <span>Voltar ao módulo</span>
                              </button>
                            );
                          })()
                        ) : (
                          <button
                            type="button"
                            disabled={selectedOption === null}
                            onClick={handleVerifyActivity}
                            className={`inline-flex items-center gap-2 min-h-[46px] px-5 rounded-xl text-sm font-semibold transition-colors ${
                              selectedOption === null
                                ? 'bg-[#1C2632] text-[#6F8299] cursor-not-allowed'
                                : 'bg-[#10B981] text-[#052016] hover:bg-[#34D399] cursor-pointer'
                            }`}
                          >
                            <span>Verificar resposta</span>
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                /* Module Overview with Sequential Lesson List */
                <>
                  <p className="text-sm leading-relaxed text-[#B6C5D6]">
                    {activeModule.description}
                  </p>

                  <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-[#10151B] border border-[#1E2833]">
                    <DuoMascot
                      variant="compact"
                      className="w-11 h-11 border border-[#24303E] shrink-0"
                      alt="Dica do DUO"
                    />
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-[#34D399]">Dica do DUO</p>
                      <p className="text-sm leading-relaxed text-[#CBD5E1]">
                        {activeModule.duoTip}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-semibold text-[#EDF2F7]">
                        Aulas em sequência
                      </h3>
                      <span className="text-xs text-[#8FA2B7]">
                        Conteúdo + atividade obrigatória
                      </span>
                    </div>

                    <div className="divide-y divide-[#1A232D] border border-[#1E2833] rounded-2xl overflow-hidden bg-[#10151B]">
                      {activeModule.lessons.map((lesson) => {
                        const isDone = completedLessonIds.includes(lesson.id);
                        const unlocked = isLessonUnlocked(
                          PYTHON_MODULES,
                          activeModule.id,
                          lesson.id,
                          completedLessonIds,
                        );

                        return (
                          <button
                            key={lesson.id}
                            type="button"
                            disabled={!unlocked}
                            onClick={() => openLesson(lesson.id)}
                            className={`w-full min-h-[64px] px-4 py-3.5 flex items-center gap-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#10B981] ${
                              unlocked
                                ? 'hover:bg-white/[0.03] cursor-pointer'
                                : 'opacity-60 cursor-not-allowed'
                            }`}
                          >
                            {isDone ? (
                              <CheckCircle2
                                className="w-5 h-5 text-[#34D399] shrink-0"
                                aria-hidden="true"
                              />
                            ) : unlocked ? (
                              <Circle
                                className="w-5 h-5 text-[#38BDF8] shrink-0"
                                aria-hidden="true"
                              />
                            ) : (
                              <Lock
                                className="w-4 h-4 text-[#52647A] shrink-0 mx-0.5"
                                aria-hidden="true"
                              />
                            )}
                            <div className="min-w-0 flex-1 space-y-0.5">
                              <p
                                className={`text-sm font-medium ${
                                  isDone
                                    ? 'text-[#EDF2F7]'
                                    : unlocked
                                      ? 'text-[#E2E8F0]'
                                      : 'text-[#8FA2B7]'
                                }`}
                              >
                                {lesson.title}
                              </p>
                              <p className="text-xs text-[#8FA2B7] leading-relaxed">
                                {unlocked
                                  ? lesson.summary
                                  : 'Conclua a aula anterior para desbloquear.'}
                              </p>
                            </div>
                            <div className="flex items-center gap-2 shrink-0">
                              <span className="text-xs font-mono tabular-nums text-[#8FA2B7]">
                                {lesson.durationMin}m · +{lesson.xp}
                              </span>
                              {unlocked && (
                                <ChevronRight
                                  className="w-4 h-4 text-[#6F8299]"
                                  aria-hidden="true"
                                />
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
