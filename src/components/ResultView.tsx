import { useState } from 'react';
import { Check, Copy, Download, RotateCcw } from 'lucide-react';
import { DEMON_BY_ID, TRAIT_META } from '../data/demons';
import type { DemonProfile, QuizResult, TraitKey } from '../types/demon';
import { downloadKeepsakeCard } from '../utils/scoring';
import { DemonArtwork } from './DemonArtwork';
import { TraitBar } from './TraitBar';

interface ResultViewProps {
  result: QuizResult;
  onRetake: () => void;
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

export function ResultView({
  result,
  onRetake,
  onBrowseCompendium,
  onInspectDemon,
}: ResultViewProps) {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const { demon, matchPercent } = result.primary;
  const ally = DEMON_BY_ID[demon.bestAllyId];
  const rival = result.nemesis;

  const handleCopy = async () => {
    const shareText = `${demon.shareLine} (${matchPercent}% match — Dark Triad: ${result.darkTriad.narcissisticFlair}% Flair, ${result.darkTriad.strategicGuile}% Guile, ${result.darkTriad.pettyPrecision}% Petty Precision)`;
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback
      const el = document.createElement('textarea');
      el.value = shareText;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await downloadKeepsakeCard(result);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <article className="fade-enter mx-auto max-w-6xl px-6 py-12 lg:py-16">
      {/* Top accession header */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--color-rule)] pb-4 text-xs text-[var(--color-ink-soft)]">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono">
          <span className="text-[var(--color-vermilion)]">{demon.plateNumber}</span>
          <span aria-hidden="true">·</span>
          <span>{demon.tradition}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{matchPercent}% canon match</span>
        </div>
        <button
          type="button"
          onClick={onRetake}
          className="inline-flex items-center gap-1.5 font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-vermilion)] transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Retake quiz
        </button>
      </div>

      {/* Primary Hero Result Sheet */}
      <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5 space-y-4">
          <button
            type="button"
            onClick={() => onInspectDemon(demon)}
            className="group block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-vermilion)]"
            aria-label={`Open full plate view for ${demon.name}`}
          >
            <div className="plate-shadow overflow-hidden rounded-sm border border-[var(--color-ochre)]/60 bg-[var(--color-vellum-card)] p-2.5">
              <DemonArtwork demon={demon} priority />
            </div>
          </button>
          <p className="font-serif text-xs italic text-[var(--color-ink-soft)]">
            {demon.plateNumber} — Provenance: {demon.sourceText}
          </p>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-[var(--color-vermilion)] px-5 py-3 text-xs font-semibold tracking-wide text-[#fbf8f2] whitespace-nowrap cursor-pointer hover:bg-[var(--color-vermilion-hover)] transition-colors"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? 'Copied result' : 'Copy share text'}
            </button>

            <button
              type="button"
              onClick={handleDownload}
              disabled={downloading}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm border border-[var(--color-rule-strong)] bg-[var(--color-vellum-card)] px-5 py-3 text-xs font-semibold tracking-wide text-[var(--color-ink)] whitespace-nowrap cursor-pointer hover:border-[var(--color-ink)] transition-colors disabled:opacity-60"
            >
              <Download className="h-4 w-4" />
              {downloading ? 'Saving card…' : 'Save keepsake PNG'}
            </button>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-2">
            <p className="font-mono text-xs tracking-[0.14em] text-[var(--color-ink-soft)] uppercase">
              Your Canon Match
            </p>
            <h1 className="font-display text-5xl font-semibold leading-[0.98] tracking-tight text-[var(--color-ink)] sm:text-6xl">
              {demon.name}
            </h1>
            <p className="font-serif text-2xl italic text-[var(--color-vermilion)]">
              {demon.epithet}
            </p>
          </div>

          <p className="text-base leading-relaxed text-[var(--color-ink)] sm:text-lg">
            {demon.summary}
          </p>

          <blockquote className="border-y border-[var(--color-rule)] py-5 font-serif text-2xl italic leading-snug text-[var(--color-ink)]">
            “{demon.quote}”
          </blockquote>

          {/* Dark Triad Three-Column Readout */}
          <div className="grid grid-cols-3 gap-6 border-b border-[var(--color-rule)] pb-7">
            <div>
              <p className="font-mono text-[11px] text-[var(--color-ink-soft)]">Theatrical Flair</p>
              <p className="mt-1 font-display text-4xl font-semibold tabular-nums text-[var(--color-ink)]">
                {result.darkTriad.narcissisticFlair}%
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] text-[var(--color-ink-soft)]">Strategic Guile</p>
              <p className="mt-1 font-display text-4xl font-semibold tabular-nums text-[var(--color-ink)]">
                {result.darkTriad.strategicGuile}%
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] text-[var(--color-ink-soft)]">Petty Precision</p>
              <p className="mt-1 font-display text-4xl font-semibold tabular-nums text-[var(--color-ink)]">
                {result.darkTriad.pettyPrecision}%
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[var(--color-ink)]">
              Psychological dossier
            </h2>
            <p className="drop-cap max-w-[68ch] text-[15px] leading-relaxed text-[var(--color-ink-muted)]">
              {demon.psychologyEssay}
            </p>
            <p className="text-sm italic font-serif text-[var(--color-ink-soft)]">
              Dominant read: {result.archetypeSummary}
            </p>
          </div>
        </div>
      </div>

      {/* Detailed Dark Triad Breakdown + Lore Notes */}
      <div className="mt-14 grid grid-cols-1 gap-10 border-t border-[var(--color-rule)] pt-12 lg:grid-cols-12">
        <div className="lg:col-span-5 space-y-6">
          <h2 className="font-display text-3xl font-semibold text-[var(--color-ink)]">
            Your six-axis profile
          </h2>
          <div className="space-y-4">
            {TRAIT_ORDER.map((key) => (
              <TraitBar
                key={key}
                label={TRAIT_META[key].label}
                value={result.userTraits[key]}
                sublabel={TRAIT_META[key].description}
                tone={
                  key === 'spite'
                    ? 'vermilion'
                    : key === 'pedantry' || key === 'indolence'
                    ? 'lapis'
                    : key === 'appetite'
                    ? 'ochre'
                    : 'malachite'
                }
              />
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 space-y-8">
          <h2 className="font-display text-3xl font-semibold text-[var(--color-ink)]">
            Dark-triad field notes
          </h2>

          <dl className="divide-y divide-[var(--color-rule)] border-y border-[var(--color-rule)]">
            <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-6">
              <dt className="font-mono text-xs text-[var(--color-ink-soft)]">Charm strategy</dt>
              <dd className="mt-1 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:col-span-2 sm:mt-0">
                {demon.darkTriadRead.charmStrategy}
              </dd>
            </div>
            <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-6">
              <dt className="font-mono text-xs text-[var(--color-ink-soft)]">Petty superpower</dt>
              <dd className="mt-1 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:col-span-2 sm:mt-0">
                {demon.darkTriadRead.pettySuperpower}
              </dd>
            </div>
            <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-6">
              <dt className="font-mono text-xs text-[var(--color-ink-soft)]">Self-sabotage loop</dt>
              <dd className="mt-1 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:col-span-2 sm:mt-0">
                {demon.darkTriadRead.selfSabotage}
              </dd>
            </div>
            <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-6">
              <dt className="font-mono text-xs text-[var(--color-ink-soft)]">Canon lore quirk</dt>
              <dd className="mt-1 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:col-span-2 sm:mt-0">
                {demon.canonQuirk}
              </dd>
            </div>
            <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-6">
              <dt className="font-mono text-xs text-[var(--color-ink-soft)]">Modern habitat</dt>
              <dd className="mt-1 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:col-span-2 sm:mt-0">
                {demon.modernHabitat}
              </dd>
            </div>
            <div className="py-4 sm:grid sm:grid-cols-3 sm:gap-6">
              <dt className="font-mono text-xs text-[var(--color-ink-soft)]">Dead giveaway</dt>
              <dd className="mt-1 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:col-span-2 sm:mt-0">
                {demon.tellTaleSign}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Runner-Up, Third Match, Closest Ally, Arch-Rival */}
      <div className="mt-14 border-t border-[var(--color-rule)] pt-12">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-semibold text-[var(--color-ink)]">
            Adjacent spirits & court politics
          </h2>
          <button
            type="button"
            onClick={onBrowseCompendium}
            className="text-sm font-medium text-[var(--color-ink-muted)] border-b border-[var(--color-rule-strong)] pb-0.5 hover:border-[var(--color-vermilion)] hover:text-[var(--color-vermilion)] transition-colors cursor-pointer"
          >
            Inspect all 26 canon &amp; pop-culture demons
          </button>
        </div>

        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {[
            {
              label: `Runner-up · ${result.runnerUp.matchPercent}%`,
              target: result.runnerUp.demon,
            },
            {
              label: `Third match · ${result.third.matchPercent}%`,
              target: result.third.demon,
            },
            {
              label: 'Closest ally',
              target: ally,
            },
            {
              label: 'Arch-rival',
              target: rival,
            },
          ].map(({ label, target }) => (
            <button
              key={`${label}-${target.id}`}
              type="button"
              onClick={() => onInspectDemon(target)}
              className="group flex flex-col text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-vermilion)]"
            >
              <div className="plate-shadow w-full overflow-hidden rounded-sm border border-[var(--color-rule)] bg-[var(--color-vellum-card)] p-1.5 transition-transform duration-200 group-hover:-translate-y-0.5">
                <DemonArtwork demon={target} />
              </div>
              <p className="mt-3 font-mono text-[11px] tabular-nums text-[var(--color-ink-soft)]">
                {label}
              </p>
              <p className="font-display text-xl font-semibold text-[var(--color-ink)] group-hover:text-[var(--color-vermilion)] transition-colors">
                {target.name}
              </p>
              <p className="font-serif text-sm italic text-[var(--color-ink-muted)] line-clamp-1">
                {target.epithet}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Share Blurb Preview */}
      <div className="mt-14 rounded-sm border border-[var(--color-rule)] bg-[var(--color-vellum-card)] p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1.5 max-w-2xl">
            <p className="font-mono text-[11px] text-[var(--color-ink-soft)] uppercase">
              Ready-made bragging rights
            </p>
            <p className="font-serif text-xl italic text-[var(--color-ink)]">
              “{demon.shareLine}”
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-2 rounded-sm border border-[var(--color-ink)] px-5 py-2.5 text-xs font-semibold text-[var(--color-ink)] whitespace-nowrap shrink-0 cursor-pointer hover:bg-[var(--color-ink)] hover:text-[var(--color-vellum)] transition-colors"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied' : 'Copy blurb'}
          </button>
        </div>
      </div>
    </article>
  );
}
