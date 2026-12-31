import { Trash2 } from 'lucide-react';
import { DEMON_BY_ID } from '../data/demons';
import type { SavedSummoning } from '../types/demon';
import { DemonArtwork } from './DemonArtwork';

interface HistoryViewProps {
  history: SavedSummoning[];
  onOpenSaved: (entry: SavedSummoning) => void;
  onClearHistory: () => void;
  onStartQuiz: () => void;
}

function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return 'Recent';
  }
}

export function HistoryView({
  history,
  onOpenSaved,
  onClearHistory,
  onStartQuiz,
}: HistoryViewProps) {
  return (
    <section className="fade-enter mx-auto max-w-5xl px-6 py-12 lg:py-16">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--color-rule)] pb-6">
        <div className="space-y-2">
          <p className="font-mono text-xs tracking-[0.14em] text-[var(--color-ink-soft)] uppercase">
            Browser Archive
          </p>
          <h1 className="font-display text-4xl font-semibold text-[var(--color-ink)] sm:text-5xl">
            Past Results
          </h1>
          <p className="text-sm text-[var(--color-ink-muted)]">
            Every demon you have matched with on this device. No accounts, no tracking, just receipts.
          </p>
        </div>

        {history.length > 0 && (
          <button
            type="button"
            onClick={onClearHistory}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-vermilion)] transition-colors cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear archive
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="rounded-sm border border-[var(--color-rule)] bg-[var(--color-vellum-card)] px-6 py-16 text-center">
          <h2 className="font-display text-3xl font-semibold text-[var(--color-ink)]">
            Your ledger is spotless
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[var(--color-ink-muted)]">
            Suspiciously spotless. Complete the twelve-question rubric to see which canon demon
            claims you first.
          </p>
          <button
            type="button"
            onClick={onStartQuiz}
            className="mt-6 rounded-sm bg-[var(--color-vermilion)] px-6 py-3 text-xs font-semibold tracking-wide text-[#fbf8f2] cursor-pointer hover:bg-[var(--color-vermilion-hover)] transition-colors"
          >
            Start the Quiz
          </button>
        </div>
      ) : (
        <div className="divide-y divide-[var(--color-rule)] border-b border-[var(--color-rule)]">
          {history.map((entry) => {
            const demon = DEMON_BY_ID[entry.demonId];
            const runnerUp = DEMON_BY_ID[entry.runnerUpId];
            if (!demon) return null;

            return (
              <div
                key={entry.id}
                className="flex flex-col gap-5 py-6 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-center gap-5">
                  <div className="h-24 w-18 shrink-0 overflow-hidden rounded-sm border border-[var(--color-rule-strong)] bg-[var(--color-vellum-card)] p-0.5">
                    <DemonArtwork demon={demon} aspectClass="h-full w-full" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-mono text-[11px] tabular-nums text-[var(--color-ink-soft)]">
                      {formatDate(entry.completedAt)} · {entry.matchPercent}% match
                    </p>
                    <h2 className="font-display text-2xl font-semibold leading-tight text-[var(--color-ink)]">
                      {demon.name}
                    </h2>
                    <p className="font-serif text-sm italic text-[var(--color-ink-muted)]">
                      {demon.epithet}
                    </p>
                    {runnerUp && (
                      <p className="text-xs text-[var(--color-ink-soft)]">
                        Runner-up: {runnerUp.name}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenSaved(entry)}
                  className="self-start rounded-sm border border-[var(--color-rule-strong)] px-4 py-2 text-xs font-semibold text-[var(--color-ink)] hover:border-[var(--color-vermilion)] hover:text-[var(--color-vermilion)] transition-colors sm:self-center whitespace-nowrap cursor-pointer"
                >
                  Open dossier
                </button>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
