import { useMemo, useState } from 'react';
import { DEMONS } from '../data/demons';
import type { DemonProfile, DemonTradition, MedallionKind } from '../types/demon';
import { DemonArtwork } from './DemonArtwork';

interface CompendiumViewProps {
  discoveredIds: Set<MedallionKind>;
  onInspectDemon: (demon: DemonProfile) => void;
  onStartQuiz: () => void;
}

type FilterOption = 'All' | DemonTradition | 'Discovered';

const FILTERS: FilterOption[] = [
  'All',
  'Biblical',
  'Apocryphal',
  'Medieval Lore',
  'Grimoire',
  'Pop Culture',
  'Discovered',
];

export function CompendiumView({
  discoveredIds,
  onInspectDemon,
  onStartQuiz,
}: CompendiumViewProps) {
  const [filter, setFilter] = useState<FilterOption>('All');

  const filtered = useMemo(() => {
    if (filter === 'All') return DEMONS;
    if (filter === 'Discovered') {
      return DEMONS.filter((d) => discoveredIds.has(d.id));
    }
    return DEMONS.filter((d) => d.tradition === filter);
  }, [filter, discoveredIds]);

  return (
    <section className="fade-enter mx-auto max-w-6xl px-6 py-12 lg:py-16">
      <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-xs tracking-[0.14em] text-[var(--color-ink-soft)] uppercase">
            Complete Archive · {DEMONS.length} Unique Results
          </p>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-5xl">
            The Illuminated Compendium
          </h1>
          <p className="text-base leading-relaxed text-[var(--color-ink-muted)]">
            Every possible outcome from the quiz—twenty-three full-color painted portraits infused
            with sacred geometry and monstrous beauty, plus three gilded folio plates across
            scripture, folklore, and pop culture.
          </p>
        </div>

        <div className="font-mono text-xs tabular-nums text-[var(--color-ink-soft)]">
          Discovered: <span className="text-[var(--color-ink)]">{discoveredIds.size}</span> / {DEMONS.length}
        </div>
      </div>

      {/* Interactive segmented filter control */}
      <div className="mb-10 flex flex-wrap items-center gap-1 rounded-sm border border-[var(--color-rule)] bg-[var(--color-vellum-deep)]/65 p-1">
        {FILTERS.map((item) => {
          const active = filter === item;
          const label =
            item === 'Discovered' ? `Discovered (${discoveredIds.size})` : item;
          return (
            <button
              key={item}
              type="button"
              onClick={() => setFilter(item)}
              className={`rounded-sm px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? 'bg-[var(--color-vellum-card)] text-[var(--color-ink)] shadow-xs'
                  : 'text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]'
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-sm border border-[var(--color-rule)] bg-[var(--color-vellum-card)] px-6 py-16 text-center">
          <h2 className="font-display text-3xl font-semibold text-[var(--color-ink)]">
            No demons discovered yet
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[var(--color-ink-muted)]">
            Take the twelve-question quiz to stamp your first result into the archive.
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
        <div className="grid grid-cols-1 gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((demon) => {
            const isDiscovered = discoveredIds.has(demon.id);
            return (
              <button
                key={demon.id}
                type="button"
                onClick={() => onInspectDemon(demon)}
                className="group flex flex-col text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-vermilion)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--color-vellum)]"
              >
                <div className="plate-shadow w-full overflow-hidden rounded-sm border border-[var(--color-rule-strong)] bg-[var(--color-vellum-card)] p-1.5 transition-transform duration-200 group-hover:-translate-y-1">
                  <DemonArtwork demon={demon} showCaptionPlate={Boolean(demon.imagePath)} />
                </div>
                <div className="mt-3 space-y-1">
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--color-ink-soft)]">
                    <span>
                      {demon.plateNumber} · {demon.tradition}
                    </span>
                    {isDiscovered && (
                      <span className="text-[var(--color-vermilion)] font-medium">
                        Matched
                      </span>
                    )}
                  </div>
                  <h2 className="font-display text-2xl font-semibold leading-tight text-[var(--color-ink)] group-hover:text-[var(--color-vermilion)] transition-colors">
                    {demon.name}
                  </h2>
                  <p className="font-serif text-sm italic leading-snug text-[var(--color-ink-muted)]">
                    {demon.epithet}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}
