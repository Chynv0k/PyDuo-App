import type { ReactNode } from 'react';
import { BookOpen, Code2, Home, User } from 'lucide-react';
import type { AppView, OverallProgress } from '../types/pyduo';
import { DuoMascot } from './DuoMascot';

interface AppShellProps {
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  progress: OverallProgress;
  displayName: string;
  children: ReactNode;
}

const NAV_ITEMS: Array<{
  id: AppView;
  label: string;
  mobileLabel: string;
  icon: typeof Home;
}> = [
  { id: 'home', label: 'Início', mobileLabel: 'Início', icon: Home },
  { id: 'learn', label: 'Aprender', mobileLabel: 'Aprender', icon: BookOpen },
  { id: 'ide', label: 'Prévia IDE', mobileLabel: 'IDE', icon: Code2 },
  { id: 'profile', label: 'Perfil', mobileLabel: 'Perfil', icon: User },
];

const VIEW_TITLES: Record<AppView, string> = {
  home: 'Apresentação',
  learn: 'Painel de aprendizado',
  ide: 'Prévia da IDE',
  profile: 'Perfil e progresso',
};

export function AppShell({
  activeView,
  onNavigate,
  progress,
  displayName,
  children,
}: AppShellProps) {
  return (
    <div className="min-h-screen bg-[#080B0E] text-[#EDF2F7] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 lg:fixed lg:inset-y-0 lg:left-0 bg-[#0B0F14] border-r border-[#1A232D] z-30">
        <div className="h-16 px-6 flex items-center gap-3 border-b border-[#1A232D]">
          <DuoMascot
            variant="compact"
            className="w-9 h-9 border border-[#1E2833] shrink-0"
            alt="DUO"
          />
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="text-xl font-semibold tracking-tight text-[#EDF2F7] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981] rounded-md"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            PyDuo
          </button>
        </div>

        <nav aria-label="Navegação principal" className="flex-1 px-3 py-5 flex flex-col gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`w-full min-h-[44px] px-3.5 rounded-xl flex items-center gap-3 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981] ${
                  isActive
                    ? 'bg-[#10B981]/14 text-[#34D399]'
                    : 'text-[#9FB0C3] hover:text-[#EDF2F7] hover:bg-[#131A22]'
                }`}
              >
                <Icon className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#1A232D]">
          <button
            type="button"
            onClick={() => onNavigate('profile')}
            className="w-full p-3 rounded-xl bg-[#10151B] border border-[#1E2833] hover:border-[#2A3746] transition-colors text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
          >
            <div className="flex items-center justify-between gap-2 text-xs text-[#9FB0C3] mb-1.5">
              <span className="truncate font-medium text-[#EDF2F7]">{displayName}</span>
              <span className="font-mono tabular-nums text-[#34D399] shrink-0">
                Nível {progress.level}
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-[#1C2632] overflow-hidden">
              <div
                className="h-full bg-[#10B981] rounded-full transition-all duration-200"
                style={{ width: `${progress.levelProgressPct}%` }}
              />
            </div>
            <p className="mt-2 text-xs text-[#8093A8] tabular-nums">
              {progress.totalXp} XP · {progress.completedLessons}/{progress.totalLessons} aulas
            </p>
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        {/* Compact Top Header (52px on mobile, 64px on desktop) */}
        <header className="sticky top-0 z-20 h-[52px] lg:h-16 bg-[#080B0E]/92 backdrop-blur-md border-b border-[#1A232D] px-4 sm:px-6 lg:px-10 flex items-center justify-between gap-4 pt-safe">
          <div className="flex items-center gap-2.5 min-w-0">
            <DuoMascot
              variant="compact"
              className="w-7 h-7 lg:hidden border border-[#1E2833] shrink-0"
              alt="DUO"
            />
            <span className="text-base font-semibold tracking-tight text-[#EDF2F7] lg:hidden whitespace-nowrap shrink-0" style={{ fontFamily: 'var(--font-display)' }}>
              PyDuo
            </span>
            <span className="hidden lg:inline text-sm font-medium text-[#9FB0C3] truncate">
              {VIEW_TITLES[activeView]}
            </span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden sm:inline text-xs text-[#9FB0C3] tabular-nums whitespace-nowrap">
              {progress.completionPct}% · <span className="text-[#EDF2F7] font-medium">{progress.totalXp} XP</span>
            </span>
            {activeView === 'home' ? (
              <button
                type="button"
                onClick={() => onNavigate('profile')}
                className="min-h-[36px] lg:min-h-[38px] px-3.5 rounded-lg text-xs font-medium bg-[#121820] border border-[#24303E] text-[#EDF2F7] hover:bg-[#19222C] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10B981]"
              >
                Ver perfil
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate(activeView === 'learn' ? 'ide' : 'learn')}
                className="min-h-[36px] lg:min-h-[38px] px-3.5 rounded-lg text-xs font-semibold bg-[#10B981] text-[#052016] hover:bg-[#34D399] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#34D399]"
              >
                {activeView === 'learn' ? 'Ver prévia IDE' : 'Explorar módulos'}
              </button>
            )}
          </div>
        </header>

        {/* Scrollable Content Viewport */}
        <main className="flex-1 px-4 sm:px-6 lg:px-10 py-6 lg:py-10 pb-[84px] lg:pb-12 max-w-[1160px] w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Mobile Fixed Bottom Navigation (60px height; 52px top + 60px bottom = 112px / 844px = 13.3% <= 15% cap) */}
      <nav
        aria-label="Navegação inferior"
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 h-[60px] bg-[#0B0F14]/95 backdrop-blur-md border-t border-[#1A232D] grid grid-cols-4 pb-safe"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#10B981] ${
                isActive ? 'text-[#34D399]' : 'text-[#8FA2B7]'
              }`}
            >
              <Icon className="w-5 h-5" aria-hidden="true" />
              <span className="text-[11px] font-medium leading-none whitespace-nowrap">
                {item.mobileLabel}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
