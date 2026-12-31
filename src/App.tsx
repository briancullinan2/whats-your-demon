import { useMemo, useState } from 'react';
import { CompendiumView } from './components/CompendiumView';
import { DemonDetailModal } from './components/DemonDetailModal';
import { Header } from './components/Header';
import { HistoryView } from './components/HistoryView';
import { LandingView } from './components/LandingView';
import { QuizView } from './components/QuizView';
import { ResultView } from './components/ResultView';
import type {
  AppView,
  DemonProfile,
  MedallionKind,
  QuizResult,
  SavedSummoning,
} from './types/demon';
import {
  buildResultFromSaved,
  calculateQuizResult,
  clearSavedHistory,
  loadSavedHistory,
  saveSummoningToHistory,
} from './utils/scoring';

export default function App() {
  const [view, setView] = useState<AppView>('landing');
  const [quizSessionKey, setQuizSessionKey] = useState(0);
  const [currentResult, setCurrentResult] = useState<QuizResult | null>(null);
  const [history, setHistory] = useState<SavedSummoning[]>(() => loadSavedHistory());
  const [inspectedDemon, setInspectedDemon] = useState<DemonProfile | null>(null);

  const discoveredIds = useMemo(() => {
    const ids = new Set<MedallionKind>();
    for (const entry of history) {
      ids.add(entry.demonId);
    }
    return ids;
  }, [history]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartQuiz = () => {
    setQuizSessionKey((prev) => prev + 1);
    setView('quiz');
    scrollToTop();
  };

  const handleNavigate = (nextView: AppView) => {
    if (nextView === 'result' && !currentResult) {
      setView('landing');
      return;
    }
    setView(nextView);
    scrollToTop();
  };

  const handleQuizComplete = (answers: Record<string, string>) => {
    const result = calculateQuizResult(answers);
    const updatedHistory = saveSummoningToHistory(result);
    setHistory(updatedHistory);
    setCurrentResult(result);
    setView('result');
    scrollToTop();
  };

  const handleOpenSaved = (entry: SavedSummoning) => {
    setCurrentResult(buildResultFromSaved(entry));
    setView('result');
    scrollToTop();
  };

  const handleClearHistory = () => {
    clearSavedHistory();
    setHistory([]);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-vellum)] text-[var(--color-ink)]">
      <Header
        currentView={view}
        historyCount={history.length}
        onNavigate={handleNavigate}
        onStartQuiz={handleStartQuiz}
      />

      <main className="flex-1">
        {view === 'landing' && (
          <LandingView
            discoveredCount={discoveredIds.size}
            onStartQuiz={handleStartQuiz}
            onBrowseCompendium={() => handleNavigate('compendium')}
            onInspectDemon={setInspectedDemon}
          />
        )}

        {view === 'quiz' && (
          <QuizView
            key={quizSessionKey}
            onComplete={handleQuizComplete}
            onExit={() => handleNavigate('landing')}
          />
        )}

        {view === 'result' && currentResult && (
          <ResultView
            result={currentResult}
            onRetake={handleStartQuiz}
            onBrowseCompendium={() => handleNavigate('compendium')}
            onInspectDemon={setInspectedDemon}
          />
        )}

        {view === 'compendium' && (
          <CompendiumView
            discoveredIds={discoveredIds}
            onInspectDemon={setInspectedDemon}
            onStartQuiz={handleStartQuiz}
          />
        )}

        {view === 'history' && (
          <HistoryView
            history={history}
            onOpenSaved={handleOpenSaved}
            onClearHistory={handleClearHistory}
            onStartQuiz={handleStartQuiz}
          />
        )}
      </main>

      <footer className="mt-auto border-t border-[var(--color-rule)] bg-[var(--color-vellum-deep)]/40">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-[var(--color-ink-soft)] sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p className="font-display text-lg font-semibold text-[var(--color-ink)]">
              Infernal Compendium
            </p>
            <p>
              Lighthearted psychological entertainment inspired by scripture, apocrypha, and
              medieval exempla. No actual curses issued.
            </p>
          </div>
          <div className="flex items-center gap-6 shrink-0">
            <button
              type="button"
              onClick={() => handleNavigate('compendium')}
              className="hover:text-[var(--color-ink)] transition-colors cursor-pointer"
            >
              Compendium
            </button>
            <button
              type="button"
              onClick={() => handleNavigate('history')}
              className="hover:text-[var(--color-ink)] transition-colors cursor-pointer"
            >
              Past Results
            </button>
            <button
              type="button"
              onClick={handleStartQuiz}
              className="font-medium text-[var(--color-vermilion)] hover:text-[var(--color-vermilion-hover)] transition-colors cursor-pointer"
            >
              Start Quiz
            </button>
          </div>
        </div>
      </footer>

      <DemonDetailModal
        demon={inspectedDemon}
        onClose={() => setInspectedDemon(null)}
        onSelectDemon={setInspectedDemon}
        onStartQuiz={handleStartQuiz}
      />
    </div>
  );
}
