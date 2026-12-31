import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { AppView } from '../types/demon';

interface HeaderProps {
  currentView: AppView;
  historyCount: number;
  onNavigate: (view: AppView) => void;
  onStartQuiz: () => void;
}

export function Header({
  currentView,
  historyCount,
  onNavigate,
  onStartQuiz,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems: Array<{ label: string; view: AppView }> = [
    { label: 'Overview', view: 'landing' },
    { label: 'Compendium', view: 'compendium' },
    { label: historyCount > 0 ? `Past Results (${historyCount})` : 'Past Results', view: 'history' },
  ];

  const handleNav = (view: AppView) => {
    setMobileOpen(false);
    onNavigate(view);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-rule)] bg-[var(--color-vellum)]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Single-line brand wordmark */}
        <button
          type="button"
          onClick={() => handleNav('landing')}
          className="font-display text-2xl font-semibold tracking-tight text-[var(--color-ink)] whitespace-nowrap shrink-0 cursor-pointer hover:text-[var(--color-vermilion)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-vermilion)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-vellum)] rounded-sm"
        >
          Infernal Compendium
        </button>

        {/* Zone 2: Clean single-line text links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[var(--color-ink-muted)]"
        >
          {navItems.map((item) => {
            const active = currentView === item.view;
            return (
              <button
                key={item.view}
                type="button"
                onClick={() => handleNav(item.view)}
                className={`whitespace-nowrap shrink-0 cursor-pointer pb-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-vermilion)] rounded-sm ${
                  active
                    ? 'text-[var(--color-ink)] border-b border-[var(--color-vermilion)]'
                    : 'hover:text-[var(--color-ink)] border-b border-transparent'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onStartQuiz();
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-sm bg-[var(--color-vermilion)] px-5 py-2.5 text-xs font-semibold tracking-wide text-[#fbf8f2] whitespace-nowrap shrink-0 cursor-pointer hover:bg-[var(--color-vermilion-hover)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-vermilion)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-vellum)]"
          >
            {currentView === 'quiz' ? 'Restart Quiz' : 'Start Quiz'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[var(--color-rule)] text-[var(--color-ink)] cursor-pointer hover:bg-[var(--color-vellum-deep)] transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile"
          className="md:hidden border-t border-[var(--color-rule)] bg-[var(--color-vellum-card)] px-6 py-4 flex flex-col gap-3"
        >
          {navItems.map((item) => (
            <button
              key={item.view}
              type="button"
              onClick={() => handleNav(item.view)}
              className={`text-left py-2 text-sm font-medium border-b border-[var(--color-rule)]/60 cursor-pointer ${
                currentView === item.view
                  ? 'text-[var(--color-vermilion)]'
                  : 'text-[var(--color-ink-muted)]'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onStartQuiz();
            }}
            className="mt-2 w-full rounded-sm bg-[var(--color-vermilion)] px-5 py-3 text-xs font-semibold tracking-wide text-[#fbf8f2] cursor-pointer"
          >
            Start Quiz
          </button>
        </nav>
      )}
    </header>
  );
}
