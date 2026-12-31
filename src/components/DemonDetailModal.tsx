import { useEffect } from 'react';
import { X } from 'lucide-react';
import { DEMON_BY_ID, TRAIT_META } from '../data/demons';
import type { DemonProfile, TraitKey } from '../types/demon';
import { DemonArtwork } from './DemonArtwork';
import { TraitBar } from './TraitBar';

interface DemonDetailModalProps {
  demon: DemonProfile | null;
  onClose: () => void;
  onSelectDemon: (demon: DemonProfile) => void;
  onStartQuiz: () => void;
}

const TRAIT_ORDER: TraitKey[] = [
  'grandiosity',
  'machiavellianism',
  'spite',
  'indolence',
  'pedantry',
  'appetite',
];

export function DemonDetailModal({
  demon,
  onClose,
  onSelectDemon,
  onStartQuiz,
}: DemonDetailModalProps) {
  useEffect(() => {
    if (!demon) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [demon, onClose]);

  if (!demon) return null;

  const ally = DEMON_BY_ID[demon.bestAllyId];
  const rival = DEMON_BY_ID[demon.archRivalId];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1b1715]/60 p-4 sm:p-6 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demon-modal-title"
      onClick={onClose}
    >
      <div
        className="fade-enter relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-sm border border-[var(--color-rule-strong)] bg-[var(--color-vellum)] plate-shadow"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[var(--color-rule)] bg-[var(--color-vellum)]/95 px-6 py-4 backdrop-blur-sm">
          <p className="font-mono text-xs text-[var(--color-ink-soft)]">
            {demon.plateNumber} · {demon.tradition} · {demon.folioRef}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dossier"
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[var(--color-rule)] text-[var(--color-ink)] hover:bg-[var(--color-vellum-deep)] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="plate-shadow overflow-hidden rounded-sm border border-[var(--color-rule-strong)] bg-[var(--color-vellum-card)] p-2">
              <DemonArtwork demon={demon} />
            </div>
            <p className="mt-3 font-serif text-xs italic text-[var(--color-ink-soft)]">
              Provenance: {demon.sourceText}
            </p>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2
                id="demon-modal-title"
                className="font-display text-4xl font-semibold leading-none text-[var(--color-ink)] sm:text-5xl"
              >
                {demon.name}
              </h2>
              <p className="mt-2 font-serif text-xl italic text-[var(--color-vermilion)]">
                {demon.epithet}
              </p>
            </div>

            <blockquote className="border-y border-[var(--color-rule)] py-4 font-serif text-lg italic leading-snug text-[var(--color-ink)]">
              “{demon.quote}”
            </blockquote>

            <p className="drop-cap text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
              {demon.psychologyEssay}
            </p>

            <dl className="grid grid-cols-1 gap-4 border-t border-[var(--color-rule)] pt-5 text-sm sm:grid-cols-2">
              <div>
                <dt className="font-mono text-[11px] text-[var(--color-ink-soft)] uppercase">
                  Canon Quirk
                </dt>
                <dd className="mt-1 leading-relaxed text-[var(--color-ink-muted)]">
                  {demon.canonQuirk}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] text-[var(--color-ink-soft)] uppercase">
                  Modern Habitat
                </dt>
                <dd className="mt-1 leading-relaxed text-[var(--color-ink-muted)]">
                  {demon.modernHabitat}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-mono text-[11px] text-[var(--color-ink-soft)] uppercase">
                  Dead Giveaway
                </dt>
                <dd className="mt-1 leading-relaxed text-[var(--color-ink-muted)]">
                  {demon.tellTaleSign}
                </dd>
              </div>
            </dl>

            <div className="space-y-3 border-t border-[var(--color-rule)] pt-5">
              <p className="font-mono text-[11px] text-[var(--color-ink-soft)] uppercase">
                Canon Trait Signature
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {TRAIT_ORDER.map((key) => (
                  <TraitBar
                    key={key}
                    label={TRAIT_META[key].label}
                    value={demon.traits[key]}
                    tone={key === 'pedantry' || key === 'indolence' ? 'lapis' : key === 'spite' ? 'vermilion' : 'ochre'}
                  />
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-rule)] pt-5 text-xs">
              <div className="flex flex-wrap items-center gap-4">
                {ally && (
                  <button
                    type="button"
                    onClick={() => onSelectDemon(ally)}
                    className="text-[var(--color-ink-muted)] hover:text-[var(--color-vermilion)] cursor-pointer"
                  >
                    Ally: <span className="font-medium text-[var(--color-ink)] underline underline-offset-4">{ally.name}</span>
                  </button>
                )}
                {rival && (
                  <button
                    type="button"
                    onClick={() => onSelectDemon(rival)}
                    className="text-[var(--color-ink-muted)] hover:text-[var(--color-vermilion)] cursor-pointer"
                  >
                    Rival: <span className="font-medium text-[var(--color-ink)] underline underline-offset-4">{rival.name}</span>
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onStartQuiz();
                }}
                className="rounded-sm bg-[var(--color-vermilion)] px-4 py-2 text-xs font-semibold text-[#fbf8f2] hover:bg-[var(--color-vermilion-hover)] transition-colors cursor-pointer"
              >
                Take the Quiz
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
