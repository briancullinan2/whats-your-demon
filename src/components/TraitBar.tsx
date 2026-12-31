interface TraitBarProps {
  label: string;
  value: number;
  sublabel?: string;
  tone?: 'vermilion' | 'lapis' | 'ochre' | 'malachite';
}

const TONE_CLASS: Record<NonNullable<TraitBarProps['tone']>, string> = {
  vermilion: 'bg-[var(--color-vermilion)]',
  lapis: 'bg-[var(--color-lapis)]',
  ochre: 'bg-[var(--color-ochre)]',
  malachite: 'bg-[var(--color-malachite)]',
};

export function TraitBar({
  label,
  value,
  sublabel,
  tone = 'vermilion',
}: TraitBarProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-sm font-medium text-[var(--color-ink)]">{label}</span>
        <span className="font-mono text-xs tabular-nums text-[var(--color-ink-muted)]">
          {value}%
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--color-vellum-deep)]">
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${TONE_CLASS[tone]}`}
          style={{ width: `${Math.max(4, Math.min(100, value))}%` }}
        />
      </div>
      {sublabel && (
        <p className="text-xs leading-snug text-[var(--color-ink-soft)]">{sublabel}</p>
      )}
    </div>
  );
}
