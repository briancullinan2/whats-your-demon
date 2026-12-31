import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/questions';

interface QuizViewProps {
  onComplete: (answers: Record<string, string>) => void;
  onExit: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function QuizView({ onComplete, onExit }: QuizViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isTallying, setIsTallying] = useState(false);

  const total = QUIZ_QUESTIONS.length;
  const question = QUIZ_QUESTIONS[currentIndex];
  const selectedId = answers[question.id];
  const progressPercent = ((currentIndex + (selectedId ? 1 : 0)) / total) * 100;

  const advance = (updatedAnswers: Record<string, string>) => {
    if (currentIndex < total - 1) {
      setCurrentIndex((prev) => prev + 1);
      return;
    }
    setIsTallying(true);
    window.setTimeout(() => {
      onComplete(updatedAnswers);
    }, 680);
  };

  const handleSelect = (optionId: string) => {
    if (isTallying) return;
    const next = { ...answers, [question.id]: optionId };
    setAnswers(next);
    window.setTimeout(() => {
      advance(next);
    }, 180);
  };

  const handleBack = () => {
    if (isTallying) return;
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    } else {
      onExit();
    }
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (isTallying) return;
      if (e.key >= '1' && e.key <= '4') {
        const idx = Number(e.key) - 1;
        const opt = question.options[idx];
        if (opt) handleSelect(opt.id);
      } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        setCurrentIndex((prev) => prev - 1);
      } else if (e.key === 'ArrowRight' && selectedId && currentIndex < total - 1) {
        setCurrentIndex((prev) => prev + 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (isTallying) {
    return (
      <section className="mx-auto flex min-h-[68vh] max-w-3xl flex-col items-center justify-center px-6 py-20 text-center fade-enter">
        <div className="mb-8 h-12 w-12 rounded-full border-2 border-[var(--color-rule)] border-t-[var(--color-vermilion)] animate-spin" />
        <p className="font-mono text-xs tracking-[0.14em] text-[var(--color-ink-soft)] uppercase">
          Consulting the margins
        </p>
        <h2 className="mt-3 font-display text-4xl font-semibold text-[var(--color-ink)]">
          Auditing your petty impulses…
        </h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--color-ink-muted)]">
          Comparing your six trait scores against all sixteen biblical, apocryphal, and medieval
          records. Titivillus is counting your hesitation.
        </p>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl px-6 py-12 lg:py-16">
      {/* Top progress header */}
      <div className="mb-10 space-y-4">
        <div className="flex items-center justify-between gap-4 text-xs">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-1.5 font-medium text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {currentIndex === 0 ? 'Back to overview' : 'Previous question'}
          </button>

          <span className="font-mono tabular-nums text-[var(--color-ink-soft)]">
            Question {String(currentIndex + 1).padStart(2, '0')} of {String(total).padStart(2, '0')}
          </span>
        </div>

        <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--color-vellum-deep)]">
          <div
            className="h-full bg-[var(--color-vermilion)] transition-all duration-300 ease-out"
            style={{ width: `${Math.max(4, progressPercent)}%` }}
          />
        </div>
      </div>

      {/* Active question card */}
      <div
        key={question.id}
        className="fade-enter rounded-sm border border-[var(--color-rule)] bg-[var(--color-vellum-card)] p-6 sm:p-10 plate-shadow"
      >
        <p className="font-mono text-xs tracking-[0.14em] text-[var(--color-vermilion)] uppercase">
          {question.kicker}
        </p>

        <h1 className="mt-3 text-balance font-display text-3xl font-semibold leading-[1.15] text-[var(--color-ink)] sm:text-[2.15rem]">
          {question.prompt}
        </h1>

        <p className="mt-3 font-serif text-base italic text-[var(--color-ink-soft)]">
          {question.footnote}
        </p>

        <div className="mt-8 space-y-3">
          {question.options.map((option, idx) => {
            const isSelected = selectedId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => handleSelect(option.id)}
                className={`group flex w-full items-start gap-4 rounded-sm border px-5 py-4 text-left transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-vermilion)] ${
                  isSelected
                    ? 'border-[var(--color-vermilion)] bg-[var(--color-vermilion)]/[0.06]'
                    : 'border-[var(--color-rule)] bg-white/60 hover:border-[var(--color-ink-soft)] hover:bg-[var(--color-vellum)]'
                }`}
              >
                <span
                  className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-sm font-mono text-xs font-medium transition-colors ${
                    isSelected
                      ? 'bg-[var(--color-vermilion)] text-[#fbf8f2]'
                      : 'border border-[var(--color-rule-strong)] text-[var(--color-ink-muted)] group-hover:border-[var(--color-ink)] group-hover:text-[var(--color-ink)]'
                  }`}
                >
                  {OPTION_LETTERS[idx]}
                </span>
                <span className="text-[15px] leading-relaxed text-[var(--color-ink)]">
                  {option.label}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-8 flex items-center justify-between border-t border-[var(--color-rule)] pt-5 text-xs text-[var(--color-ink-soft)]">
          <span>Tip: Press keys 1–4 to answer swiftly</span>
          {selectedId && currentIndex < total - 1 && (
            <button
              type="button"
              onClick={() => setCurrentIndex((prev) => prev + 1)}
              className="inline-flex items-center gap-1.5 font-medium text-[var(--color-ink)] hover:text-[var(--color-vermilion)] cursor-pointer"
            >
              Next question
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
