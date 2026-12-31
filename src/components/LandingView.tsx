import { ArrowRight } from 'lucide-react';
import { DEMON_BY_ID, DEMONS, FEATURED_DEMON_IDS, TRAIT_META } from '../data/demons';
import type { DemonProfile, TraitKey } from '../types/demon';
import { DemonArtwork } from './DemonArtwork';

interface LandingViewProps {
  discoveredCount: number;
  onStartQuiz: () => void;
  onBrowseCompendium: () => void;
  onInspectDemon: (demon: DemonProfile) => void;
}

const TRAIT_ORDER: TraitKey[] = [
  'grandiosity',
  'machiavellianism',
  'spite',
  'indolence',
  'pedantry',
  'appetite',
];

export function LandingView({
  discoveredCount,
  onStartQuiz,
  onBrowseCompendium,
  onInspectDemon,
}: LandingViewProps) {
  const titivillus = DEMON_BY_ID.titivillus;
  const azazel = DEMON_BY_ID.azazel;
  const lucifer = DEMON_BY_ID.lucifer;
  const featuredDemons = FEATURED_DEMON_IDS.map((id) => DEMON_BY_ID[id]);

  return (
    <div className="fade-enter">
      {/* Exhibition Hero */}
      <section className="mx-auto max-w-6xl px-6 pb-16 pt-12 lg:pb-20 lg:pt-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6 space-y-7">
            <p className="font-mono text-xs tracking-[0.14em] text-[var(--color-ink-soft)] uppercase">
              Illustrated Personality Rubric · {DEMONS.length} Canon &amp; Pop-Culture Figures
            </p>

            <h1 className="text-balance font-display text-[clamp(2.6rem,4.6vw,4.15rem)] font-semibold leading-[1.04] tracking-tight text-[var(--color-ink)]">
              Which biblical or pop-culture demon matches your motives?
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[var(--color-ink-muted)] sm:text-lg">
              Forget generic “cunning trickster foxes” and gloomy woodcuts. Answer fourteen everyday
              questions packed with subtle psychological trickery to meet your match—from Titivillus
              and cosmic Azazel to Lucifer, Crowley, Buer, and Stolas.
            </p>

            <div className="flex flex-wrap items-center gap-5 pt-2">
              <button
                type="button"
                onClick={onStartQuiz}
                className="inline-flex items-center gap-2.5 rounded-sm bg-[var(--color-vermilion)] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#fbf8f2] whitespace-nowrap cursor-pointer hover:bg-[var(--color-vermilion-hover)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-vermilion)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-vellum)]"
              >
                Start the Quiz
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onBrowseCompendium}
                className="text-sm font-medium text-[var(--color-ink)] border-b border-[var(--color-rule-strong)] pb-0.5 hover:border-[var(--color-vermilion)] hover:text-[var(--color-vermilion)] transition-colors whitespace-nowrap cursor-pointer"
              >
                Browse all {DEMONS.length} demons
              </button>
            </div>
          </div>

          {/* Right: Museum Exhibition Triptych featuring Azazel, Titivillus & Lucifer */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-12 items-end gap-4">
              <button
                type="button"
                onClick={() => onInspectDemon(azazel)}
                className="group col-span-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-vermilion)]"
                aria-label="Inspect Azazel"
              >
                <div className="plate-shadow overflow-hidden rounded-sm border border-[var(--color-rule-strong)] bg-[var(--color-vellum-card)] p-1.5">
                  <DemonArtwork demon={azazel} priority />
                </div>
                <p className="mt-2 font-serif text-base font-medium leading-tight text-[var(--color-ink)]">
                  Azazel
                </p>
                <p className="font-mono text-[10px] text-[var(--color-ink-soft)]">Plate XII</p>
              </button>

              <button
                type="button"
                onClick={() => onInspectDemon(titivillus)}
                className="group col-span-5 -translate-y-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-vermilion)]"
                aria-label="Inspect Titivillus"
              >
                <div className="plate-shadow overflow-hidden rounded-sm border border-[var(--color-ochre)]/60 bg-[var(--color-vellum-card)] p-2">
                  <DemonArtwork demon={titivillus} priority />
                </div>
                <p className="mt-2.5 font-serif text-lg font-semibold leading-tight text-[var(--color-ink)]">
                  Titivillus
                </p>
                <p className="font-mono text-[10px] text-[var(--color-vermilion)]">
                  Plate I · Featured
                </p>
              </button>

              <button
                type="button"
                onClick={() => onInspectDemon(lucifer)}
                className="group col-span-3 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-vermilion)]"
                aria-label="Inspect Lucifer"
              >
                <div className="plate-shadow overflow-hidden rounded-sm border border-[var(--color-rule-strong)] bg-[var(--color-vellum-card)] p-1.5">
                  <DemonArtwork demon={lucifer} priority />
                </div>
                <p className="mt-2 font-serif text-base font-medium leading-tight text-[var(--color-ink)]">
                  Lucifer
                </p>
                <p className="font-mono text-[10px] text-[var(--color-ink-soft)]">Plate XVII</p>
              </button>
            </div>
          </div>
        </div>

        {/* Quiet unboxed exhibition metadata ribbon */}
        <div className="mt-14 border-y border-[var(--color-rule)] py-4">
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-xs text-[var(--color-ink-muted)]">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-mono tabular-nums text-[var(--color-ink)]">{DEMONS.length} unique figures</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">14 everyday questions</span>
              <span aria-hidden="true">·</span>
              <span>12 painted portraits + 14 symbolic folios</span>
              <span aria-hidden="true">·</span>
              <span>About 3 minutes</span>
            </div>
            <div className="font-mono tabular-nums text-[var(--color-ink-soft)]">
              {discoveredCount > 0
                ? `${discoveredCount} of ${DEMONS.length} discovered locally`
                : 'Results saved locally in your browser'}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Painted Plates Gallery */}
      <section className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.14em] text-[var(--color-ink-soft)] uppercase">
              Painted Gallery · {featuredDemons.length} Character &amp; Symbology Plates
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">
              Twelve illustrated portraits combining character &amp; lore
            </h2>
          </div>
          <button
            type="button"
            onClick={onBrowseCompendium}
            className="self-start text-sm font-medium text-[var(--color-ink-muted)] border-b border-[var(--color-rule-strong)] pb-0.5 hover:border-[var(--color-vermilion)] hover:text-[var(--color-vermilion)] transition-colors sm:self-auto whitespace-nowrap cursor-pointer"
          >
            View all {DEMONS.length} plates
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featuredDemons.map((demon) => (
            <button
              key={demon.id}
              type="button"
              onClick={() => onInspectDemon(demon)}
              className="group flex flex-col text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-vermilion)] focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--color-vellum)]"
            >
              <div className="plate-shadow w-full overflow-hidden rounded-sm border border-[var(--color-rule-strong)] bg-[var(--color-vellum-card)] p-2 transition-transform duration-300 ease-out group-hover:-translate-y-1">
                <DemonArtwork demon={demon} showCaptionPlate />
              </div>
              <div className="mt-4 space-y-1.5">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-mono text-[11px] text-[var(--color-ink-soft)]">
                    {demon.plateNumber} · {demon.tradition}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[var(--color-ink)] group-hover:text-[var(--color-vermilion)] transition-colors">
                  {demon.name}
                </h3>
                <p className="font-serif text-base italic text-[var(--color-ink-muted)]">
                  {demon.epithet}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Titivillus Curatorial Spotlight */}
      <section className="mx-auto max-w-6xl px-6 py-12 lg:py-16">
        <div className="border-y border-[var(--color-rule)] py-12 lg:py-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <button
                type="button"
                onClick={() => onInspectDemon(titivillus)}
                className="group block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-vermilion)]"
              >
                <div className="plate-shadow mx-auto max-w-xs overflow-hidden rounded-sm border border-[var(--color-ochre)]/50 bg-[var(--color-vellum-card)] p-2 lg:mx-0">
                  <DemonArtwork demon={titivillus} />
                </div>
              </button>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <p className="font-mono text-xs tracking-[0.14em] text-[var(--color-vermilion)] uppercase">
                Curator’s Favorite · Medieval Exempla, c. 1220
              </p>
              <blockquote className="text-balance font-serif text-3xl font-medium italic leading-[1.2] text-[var(--color-ink)] sm:text-4xl">
                “{titivillus.quote}”
              </blockquote>
              <p className="max-w-2xl text-base leading-relaxed text-[var(--color-ink-muted)]">
                Most internet quizzes lump everyone into a vaguely edgy animal mascot. Real medieval
                demonology is infinitely funnier. Titivillus literally carried a sack behind
                distracted scribes and mumbling monks just to collect their dropped syllables for
                his daily quota. Yes, he is fully earnable in this quiz.
              </p>
              <div className="flex flex-wrap items-center gap-6 pt-1">
                <button
                  type="button"
                  onClick={() => onInspectDemon(titivillus)}
                  className="text-sm font-medium text-[var(--color-ink)] border-b border-[var(--color-vermilion)] pb-0.5 hover:text-[var(--color-vermilion)] transition-colors cursor-pointer"
                >
                  Read Titivillus’s full dossier
                </button>
                <span aria-hidden="true" className="text-[var(--color-rule-strong)]">
                  ·
                </span>
                <span className="font-mono text-xs text-[var(--color-ink-soft)]">
                  Plus Lucifer, Crowley, Mazikeen, Pazuzu, Baphomet, Chernabog, Krampus, Samael, Alastor &amp; Mara
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Six Psychological Dimensions */}
      <section className="mx-auto max-w-6xl px-6 pb-20 pt-8">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs tracking-[0.14em] text-[var(--color-ink-soft)] uppercase">
            Methodology · Dark-Triad Adjacent
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[var(--color-ink)] sm:text-4xl">
            Six suspiciously accurate traits scored behind the curtain
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-8 border-t border-[var(--color-rule)] pt-8 md:grid-cols-2 lg:grid-cols-3">
          {TRAIT_ORDER.map((key, idx) => {
            const meta = TRAIT_META[key];
            return (
              <div key={key} className="space-y-2">
                <p className="font-mono text-[11px] tabular-nums text-[var(--color-ink-soft)]">
                  0{idx + 1}. {meta.poleLow} — {meta.poleHigh}
                </p>
                <h3 className="font-display text-2xl font-semibold text-[var(--color-ink)]">
                  {meta.label}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--color-ink-muted)]">
                  {meta.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Closing quiet CTA */}
        <div className="mt-16 flex flex-col items-start justify-between gap-6 border-t border-[var(--color-rule)] pt-12 sm:flex-row sm:items-center">
          <div className="space-y-1.5">
            <h2 className="font-display text-3xl font-semibold text-[var(--color-ink)]">
              Ready to meet your patron demon?
            </h2>
            <p className="text-sm text-[var(--color-ink-muted)]">
              Twelve quick scenario questions. Zero sign-up required. Shareable keepsake plate at the end.
            </p>
          </div>
          <button
            type="button"
            onClick={onStartQuiz}
            className="inline-flex items-center gap-2.5 rounded-sm bg-[var(--color-vermilion)] px-7 py-3.5 text-sm font-semibold tracking-wide text-[#fbf8f2] whitespace-nowrap shrink-0 cursor-pointer hover:bg-[var(--color-vermilion-hover)] transition-colors"
          >
            Start the Quiz
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
