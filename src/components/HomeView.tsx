import { ArrowRight, BookOpen, Code2, Lock, ShieldCheck } from 'lucide-react';
import { PYTHON_MODULES } from '../data/modules';
import type { AppView, OverallProgress } from '../types/pyduo';
import { getModuleProgress } from '../utils/progress';
import { CodeSnippet } from './CodeSnippet';
import { DuoMascot } from './DuoMascot';

interface HomeViewProps {
  progress: OverallProgress;
  completedLessonIds: string[];
  onNavigate: (view: AppView) => void;
  onSelectModule: (moduleId: string) => void;
}

export function HomeView({
  progress,
  completedLessonIds,
  onNavigate,
  onSelectModule,
}: HomeViewProps) {
  const featuredModules = PYTHON_MODULES.slice(0, 3);

  return (
    <div className="space-y-12 lg:space-y-16">
      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <p className="text-xs sm:text-sm font-medium text-[#34D399] tracking-wide">
            PyDuo · Aprendizado progressivo de Python
          </p>

          <h1
            className="text-[clamp(2.25rem,4.5vw,3.5rem)] leading-[1.08] font-semibold tracking-[-0.025em] text-[#EDF2F7]"
            style={{ textWrap: 'balance' }}
          >
            Aprenda Python com ritmo de jogo e rigor de IDE.
          </h1>

          <p className="text-base sm:text-[17px] leading-relaxed text-[#9FB0C3] max-w-[60ch]">
            O PyDuo reúne módulos em sequência, atividades obrigatórias guiadas pelo mascote hacker{' '}
            <strong className="text-[#EDF2F7] font-semibold">DUO</strong> e uma prévia de
            ambiente de código pensada para computador e iPhone.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('learn')}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-xl bg-[#10B981] text-[#052016] text-sm font-semibold hover:bg-[#34D399] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#34D399]"
            >
              <span>{progress.completedLessons > 0 ? 'Continuar trilha' : 'Começar trilha'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('ide')}
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 rounded-xl bg-[#10151B] border border-[#24303E] text-[#EDF2F7] text-sm font-medium hover:bg-[#151C24] hover:border-[#334457] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
            >
              <span>Abrir prévia da IDE</span>
            </button>
          </div>

          <p className="text-xs text-[#7E91A6] leading-relaxed max-w-[56ch]">
            Seu progresso começa em 0%, é salvo apenas neste navegador e avança conforme você conclui cada aula e atividade. A execução real de Python será adicionada em uma etapa futura.
          </p>
        </div>

        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="relative w-full max-w-[380px] aspect-square rounded-3xl overflow-hidden border border-[#151E27] bg-[#090C0F]">
            <DuoMascot
              variant="hero"
              className="w-full h-full"
              alt="Mascote original DUO do PyDuo usando capuz escuro e visor terminal esmeralda"
            />
          </div>
          <p className="mt-3 text-xs text-[#8FA2B7] text-center">
            DUO · Mascote guia do PyDuo · Interface escura tecnológica
          </p>
        </div>
      </section>

      {/* Real User Progress Strip */}
      <section
        aria-label="Resumo do seu progresso"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4 border-y border-[#1A232D] py-6"
      >
        <div className="space-y-1">
          <p className="text-xs text-[#8FA2B7]">Progresso total</p>
          <p
            className="text-2xl font-semibold text-[#EDF2F7] tabular-nums"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {progress.completionPct}%
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-xs text-[#8FA2B7]">Aulas concluídas</p>
          <p
            className="text-2xl font-semibold text-[#EDF2F7] tabular-nums"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {progress.completedLessons}/{progress.totalLessons}
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-xs text-[#8FA2B7]">XP conquistado</p>
          <p
            className="text-2xl font-semibold text-[#34D399] tabular-nums"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {progress.totalXp} XP
          </p>
        </div>
        <div className="space-y-1">
          <p className="text-xs text-[#8FA2B7]">Nível atual</p>
          <p
            className="text-2xl font-semibold text-[#EDF2F7] tabular-nums"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Nível {progress.level}
          </p>
        </div>
      </section>

      {/* Three Architectural Pillars */}
      <section className="space-y-6">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-semibold tracking-tight text-[#EDF2F7]">
            Pilares da experiência PyDuo
          </h2>
          <p className="text-sm text-[#9FB0C3]">
            Uma base modular preparada para receber execução real de Python nas próximas fases.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-6 rounded-2xl bg-[#10151B] border border-[#1E2833] space-y-3">
            <BookOpen className="w-5 h-5 text-[#34D399]" aria-hidden="true" />
            <h3 className="text-base font-semibold text-[#EDF2F7]">
              Evolução real em sequência
            </h3>
            <p className="text-sm leading-relaxed text-[#9FB0C3]">
              Apenas o primeiro módulo começa liberado. Cada etapa abre somente após concluir o conteúdo e a atividade obrigatória anterior.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#10151B] border border-[#1E2833] space-y-3">
            <Code2 className="w-5 h-5 text-[#38BDF8]" aria-hidden="true" />
            <h3 className="text-base font-semibold text-[#EDF2F7]">
              Prévia da IDE profissional
            </h3>
            <p className="text-sm leading-relaxed text-[#9FB0C3]">
              Visualização de código Python com destaque de sintaxe, numeração de linhas e notas contextuais do DUO.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#10151B] border border-[#1E2833] space-y-3">
            <ShieldCheck className="w-5 h-5 text-[#F59E0B]" aria-hidden="true" />
            <h3 className="text-base font-semibold text-[#EDF2F7]">
              Sem progresso fictício
            </h3>
            <p className="text-sm leading-relaxed text-[#9FB0C3]">
              Novos alunos começam em 0% e 0 XP. Cada número salvo no perfil reflete exclusivamente atividades concluídas por você.
            </p>
          </div>
        </div>
      </section>

      {/* Curriculum + Code Preview Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 space-y-4">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-xl font-semibold text-[#EDF2F7]">
              Primeiros módulos da trilha
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('learn')}
              className="text-xs font-medium text-[#34D399] hover:text-[#6EE7B7] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981] rounded"
            >
              Ver todos os 6
            </button>
          </div>

          <div className="divide-y divide-[#1A232D] border-t border-b border-[#1A232D]">
            {featuredModules.map((mod) => {
              const modProgress = getModuleProgress(
                mod,
                completedLessonIds,
                PYTHON_MODULES,
              );
              return (
                <button
                  key={mod.id}
                  type="button"
                  disabled={!modProgress.isUnlocked}
                  onClick={() => onSelectModule(mod.id)}
                  className={`w-full py-4 flex items-center justify-between gap-4 text-left transition-colors px-2 -mx-2 rounded-lg ${
                    modProgress.isUnlocked
                      ? 'hover:bg-white/[0.02] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]'
                      : 'opacity-65 cursor-not-allowed'
                  }`}
                >
                  <div className="min-w-0 space-y-1">
                    <p className="text-sm font-semibold text-[#EDF2F7] truncate">
                      {mod.title}
                    </p>
                    <p className="text-xs text-[#8FA2B7]">
                      {mod.level} · {mod.lessons.length} aulas · {modProgress.status}
                    </p>
                  </div>
                  <span className="text-xs font-mono tabular-nums text-[#34D399] shrink-0 inline-flex items-center gap-1.5">
                    {!modProgress.isUnlocked ? (
                      <Lock className="w-3.5 h-3.5 text-[#6F8299]" aria-hidden="true" />
                    ) : (
                      `${modProgress.percentage}%`
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-6 space-y-3">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-xl font-semibold text-[#EDF2F7]">
              Amostra de sintaxe
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('ide')}
              className="text-xs font-medium text-[#38BDF8] hover:text-[#7DD3FC] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8] rounded"
            >
              Explorar arquivos
            </button>
          </div>
          <CodeSnippet
            title="ola_duo.py"
            code={PYTHON_MODULES[0].previewCode}
          />
          <p className="text-xs text-[#7E91A6]">
            Visualização estática para estudo de leitura. O executor Python será conectado em etapa posterior.
          </p>
        </div>
      </section>
    </div>
  );
}
