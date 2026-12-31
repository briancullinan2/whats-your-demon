import fs from 'node:fs';
import path from 'node:path';
import { DEMONS } from '../src/data/demons.ts';
import { QUIZ_QUESTIONS } from '../src/data/questions.ts';
import type { DemonProfile, TraitKey } from '../src/types/demon.ts';

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, 'static-site');
const REWARDS_DIR = path.join(OUT_DIR, 'rewards');
const IMAGES_DIR = path.join(OUT_DIR, 'assets', 'images');

const TRAIT_META: Record<TraitKey, { label: string; description: string }> = {
  grandiosity: {
    label: 'Grandiosity',
    description: 'How strongly your entrance expects an unspoken orchestral swell.',
  },
  machiavellianism: {
    label: 'Machiavellianism',
    description: 'Willingness to read the fine print three moves before anyone sighs.',
  },
  spite: {
    label: 'Spite',
    description: 'Retention rate for minor slights, broken promises, and bad table manners.',
  },
  indolence: {
    label: 'Strategic Indolence',
    description: 'Genius invested purely in doing less work with better optics.',
  },
  pedantry: {
    label: 'Pedantry',
    description: 'Physical discomfort caused by misused semicolons and sloppy lore.',
  },
  appetite: {
    label: 'Appetite',
    description: 'Devotion to velvet, good lighting, petty drama, and second desserts.',
  },
};

function escapeHtml(input: string): string {
  return input
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function safeJsonForScript(data: unknown): string {
  return JSON.stringify(data).replaceAll('</script', '<\\/script');
}

function ensureCleanDir(dir: string): void {
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
}

function renderStylesCss(): string {
  return `:root {
  --vellum: #f6f1e7;
  --vellum-deep: #ede6d8;
  --vellum-card: #fbf8f2;
  --rule: #d9cfc0;
  --rule-strong: #bfb29e;
  --ink: #1b1715;
  --ink-muted: #5a4f45;
  --ink-soft: #75685c;
  --vermilion: #942b20;
  --vermilion-hover: #7a2219;
  --lapis: #1b3a66;
  --ochre: #8f651f;
  --malachite: #1e4d3b;
  --font-serif: "Cormorant Garamond", Georgia, serif;
  --font-sans: "DM Sans", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, SFMono-Regular, monospace;
}

* {
  box-sizing: border-box;
}

html, body {
  margin: 0;
  padding: 0;
  background-color: var(--vellum);
  color: var(--ink);
  font-family: var(--font-sans);
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}

body {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-image:
    radial-gradient(ellipse 90% 55% at 50% -10%, rgba(143, 101, 31, 0.06), transparent),
    radial-gradient(ellipse 60% 40% at 95% 85%, rgba(27, 58, 102, 0.045), transparent);
}

a {
  color: inherit;
}

h1, h2, h3, .font-serif {
  font-family: var(--font-serif);
}

.font-mono {
  font-family: var(--font-mono);
}

.container {
  width: 100%;
  max-width: 1152px;
  margin: 0 auto;
  padding: 0 24px;
}

.site-header {
  position: sticky;
  top: 0;
  z-index: 40;
  background: rgba(246, 241, 231, 0.95);
  backdrop-filter: blur(6px);
  border-bottom: 1px solid var(--rule);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 16px 0;
}

.brand {
  font-family: var(--font-serif);
  font-size: 1.5rem;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
}

.brand:hover {
  color: var(--vermilion);
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 24px;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--ink-muted);
}

.nav-links a {
  text-decoration: none;
  white-space: nowrap;
  padding-bottom: 2px;
  border-bottom: 1px solid transparent;
}

.nav-links a:hover,
.nav-links a.active {
  color: var(--ink);
  border-bottom-color: var(--vermilion);
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 11px 22px;
  border-radius: 2px;
  font-size: 0.8125rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-decoration: none;
  cursor: pointer;
  border: 1px solid transparent;
  transition: background-color 150ms ease, border-color 150ms ease, color 150ms ease;
  white-space: nowrap;
}

.btn-primary {
  background: var(--vermilion);
  color: #fbf8f2;
}

.btn-primary:hover {
  background: var(--vermilion-hover);
}

.btn-secondary {
  background: var(--vellum-card);
  color: var(--ink);
  border-color: var(--rule-strong);
}

.btn-secondary:hover {
  border-color: var(--ink);
}

.text-link {
  font-size: 0.875rem;
  font-weight: 500;
  text-decoration: none;
  border-bottom: 1px solid var(--rule-strong);
  padding-bottom: 2px;
}

.text-link:hover {
  color: var(--vermilion);
  border-bottom-color: var(--vermilion);
}

main {
  flex: 1;
}

.eyebrow {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--ink-soft);
  margin: 0;
}

.eyebrow-accent {
  color: var(--vermilion);
}

.hero {
  display: grid;
  grid-template-columns: 1fr;
  gap: 48px;
  align-items: center;
  padding: 56px 0 64px;
}

@media (min-width: 960px) {
  .hero {
    grid-template-columns: 1.05fr 0.95fr;
    padding: 72px 0;
  }
}

.hero h1 {
  font-size: clamp(2.5rem, 4.6vw, 4rem);
  font-weight: 600;
  line-height: 1.04;
  letter-spacing: -0.01em;
  margin: 14px 0 18px;
  text-wrap: balance;
}

.hero p.lead {
  font-size: 1.0625rem;
  color: var(--ink-muted);
  max-width: 54ch;
  margin: 0 0 28px;
}

.actions-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 18px;
}

.plate-frame {
  background: var(--vellum-card);
  border: 1px solid var(--rule-strong);
  border-radius: 2px;
  padding: 8px;
  box-shadow: 0 20px 45px -24px rgba(27, 23, 21, 0.28), 0 4px 12px -4px rgba(27, 23, 21, 0.12);
}

.plate-frame img {
  display: block;
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  object-position: top;
}

.medallion-plate {
  aspect-ratio: 3 / 4;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 20px;
  border: 1px solid rgba(212, 175, 100, 0.55);
  position: relative;
}

.medallion-inner {
  border: 1px solid rgba(212, 175, 100, 0.45);
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 16px;
}

.medallion-initial {
  width: 96px;
  height: 96px;
  border-radius: 999px;
  border: 1.5px solid;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-serif);
  font-size: 3.1rem;
  font-weight: 600;
  margin: 14px 0;
  background: rgba(246, 241, 231, 0.08);
}

.triptych {
  display: grid;
  grid-template-columns: 4fr 5fr 3fr;
  gap: 14px;
  align-items: end;
}

.triptych a {
  text-decoration: none;
  display: block;
}

.triptych-center {
  transform: translateY(-16px);
}

.triptych-caption {
  margin-top: 8px;
  font-family: var(--font-serif);
  font-size: 1rem;
  font-weight: 600;
}

.triptych-sub {
  font-family: var(--font-mono);
  font-size: 0.65rem;
  color: var(--ink-soft);
}

.ribbon {
  border-top: 1px solid var(--rule);
  border-bottom: 1px solid var(--rule);
  padding: 14px 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px 24px;
  font-size: 0.78rem;
  color: var(--ink-muted);
}

.section {
  padding: 56px 0;
}

.section-header {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 32px;
}

.section-header h2,
.section-header h1 {
  font-size: clamp(2rem, 3.2vw, 2.75rem);
  font-weight: 600;
  margin: 8px 0 0;
}

.grid-3 {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
  gap: 28px;
}

.grid-4 {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
  gap: 24px;
}

.demon-card {
  text-decoration: none;
  display: flex;
  flex-direction: column;
}

.demon-card:hover h3 {
  color: var(--vermilion);
}

.demon-card .meta {
  margin-top: 12px;
  font-family: var(--font-mono);
  font-size: 0.68rem;
  color: var(--ink-soft);
}

.demon-card h3 {
  margin: 4px 0 2px;
  font-size: 1.5rem;
  font-weight: 600;
}

.demon-card .epithet {
  font-family: var(--font-serif);
  font-style: italic;
  font-size: 0.98rem;
  color: var(--ink-muted);
  margin: 0;
}

/* Filter bar */
.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  background: rgba(237, 230, 216, 0.7);
  border: 1px solid var(--rule);
  border-radius: 2px;
  padding: 4px;
  margin-bottom: 32px;
}

.filter-btn {
  border: 0;
  background: transparent;
  padding: 8px 14px;
  font-family: var(--font-sans);
  font-size: 0.78rem;
  font-weight: 500;
  color: var(--ink-muted);
  cursor: pointer;
  border-radius: 2px;
}

.filter-btn.active {
  background: var(--vellum-card);
  color: var(--ink);
  box-shadow: 0 1px 2px rgba(27, 23, 21, 0.08);
}

/* Quiz */
.quiz-wrap {
  max-width: 760px;
  margin: 0 auto;
  padding: 48px 0 72px;
}

.progress-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.78rem;
  color: var(--ink-soft);
  margin-bottom: 12px;
}

.progress-track {
  height: 4px;
  background: var(--vellum-deep);
  border-radius: 999px;
  overflow: hidden;
  margin-bottom: 32px;
}

.progress-fill {
  height: 100%;
  background: var(--vermilion);
  width: 8%;
  transition: width 260ms ease;
}

.quiz-card {
  background: var(--vellum-card);
  border: 1px solid var(--rule);
  border-radius: 2px;
  padding: 32px;
  box-shadow: 0 20px 45px -24px rgba(27, 23, 21, 0.25);
}

@media (max-width: 600px) {
  .quiz-card {
    padding: 22px;
  }
}

.quiz-card h1 {
  font-size: clamp(1.75rem, 3vw, 2.2rem);
  font-weight: 600;
  line-height: 1.16;
  margin: 10px 0 8px;
}

.quiz-footnote {
  font-family: var(--font-serif);
  font-style: italic;
  color: var(--ink-soft);
  margin: 0 0 24px;
}

.options-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.option-btn {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  width: 100%;
  text-align: left;
  background: rgba(255, 255, 255, 0.65);
  border: 1px solid var(--rule);
  border-radius: 2px;
  padding: 15px 18px;
  font-family: var(--font-sans);
  font-size: 0.94rem;
  color: var(--ink);
  cursor: pointer;
  transition: background-color 140ms ease, border-color 140ms ease;
}

.option-btn:hover {
  background: var(--vellum);
  border-color: var(--ink-soft);
}

.option-btn.selected {
  border-color: var(--vermilion);
  background: rgba(148, 43, 32, 0.06);
}

.option-key {
  width: 24px;
  height: 24px;
  flex-shrink: 0;
  border: 1px solid var(--rule-strong);
  border-radius: 2px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--ink-muted);
  margin-top: 2px;
}

.option-btn.selected .option-key {
  background: var(--vermilion);
  border-color: var(--vermilion);
  color: #fbf8f2;
}

.status-box {
  text-align: center;
  padding: 56px 24px;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 2px solid var(--rule);
  border-top-color: var(--vermilion);
  border-radius: 999px;
  margin: 0 auto 20px;
  animation: spin 750ms linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* Reward sheet */
.reward-hero {
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
  padding: 32px 0 48px;
}

@media (min-width: 900px) {
  .reward-hero {
    grid-template-columns: 5fr 7fr;
    gap: 52px;
  }
}

.reward-name {
  font-size: clamp(2.9rem, 5vw, 4.25rem);
  font-weight: 600;
  line-height: 0.98;
  margin: 8px 0 8px;
}

.reward-epithet {
  font-family: var(--font-serif);
  font-style: italic;
  font-size: 1.5rem;
  color: var(--vermilion);
  margin: 0 0 20px;
}

.quote-block {
  border-top: 1px solid var(--rule);
  border-bottom: 1px solid var(--rule);
  padding: 18px 0;
  margin: 24px 0;
  font-family: var(--font-serif);
  font-style: italic;
  font-size: 1.5rem;
  line-height: 1.25;
}

.drop-cap::first-letter {
  font-family: var(--font-serif);
  font-size: 3.4rem;
  line-height: 0.82;
  font-weight: 600;
  float: left;
  padding-right: 8px;
  padding-top: 4px;
  color: var(--vermilion);
}

.triad-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  padding-bottom: 24px;
  margin-bottom: 24px;
  border-bottom: 1px solid var(--rule);
}

.triad-label {
  font-family: var(--font-mono);
  font-size: 0.7rem;
  color: var(--ink-soft);
}

.triad-val {
  font-family: var(--font-serif);
  font-size: 2.2rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  line-height: 1.1;
}

.details-split {
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
  border-top: 1px solid var(--rule);
  padding: 44px 0;
}

@media (min-width: 900px) {
  .details-split {
    grid-template-columns: 5fr 7fr;
  }
}

.trait-row {
  margin-bottom: 16px;
}

.trait-row-head {
  display: flex;
  justify-content: space-between;
  font-size: 0.875rem;
  font-weight: 500;
  margin-bottom: 6px;
}

.trait-row-head span:last-child {
  font-family: var(--font-mono);
  font-size: 0.75rem;
  color: var(--ink-muted);
  font-variant-numeric: tabular-nums;
}

.trait-track {
  height: 8px;
  background: var(--vellum-deep);
  border-radius: 999px;
  overflow: hidden;
}

.trait-fill {
  height: 100%;
  border-radius: 999px;
}

.notes-dl {
  margin: 0;
  border-top: 1px solid var(--rule);
}

.notes-item {
  padding: 14px 0;
  border-bottom: 1px solid var(--rule);
  display: grid;
  grid-template-columns: 1fr;
  gap: 4px 20px;
}

@media (min-width: 600px) {
  .notes-item {
    grid-template-columns: 170px 1fr;
  }
}

.notes-item dt {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  color: var(--ink-soft);
}

.notes-item dd {
  margin: 0;
  font-size: 0.9rem;
  color: var(--ink-muted);
}

.site-footer {
  border-top: 1px solid var(--rule);
  background: rgba(237, 230, 216, 0.45);
  padding: 28px 0;
  margin-top: 48px;
  font-size: 0.78rem;
  color: var(--ink-soft);
}

.footer-inner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.footer-links {
  display: flex;
  gap: 20px;
}

.footer-links a {
  text-decoration: none;
}

.footer-links a:hover {
  color: var(--ink);
}

@media (max-width: 640px) {
  .nav-links {
    display: none;
  }
}
`;
}

function renderHeader(active: 'home' | 'quiz' | 'compendium', prefix: string): string {
  return `<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="${prefix}index.html">Infernal Compendium</a>
    <nav class="nav-links" aria-label="Primary">
      <a href="${prefix}index.html" class="${active === 'home' ? 'active' : ''}">Overview</a>
      <a href="${prefix}compendium.html" class="${active === 'compendium' ? 'active' : ''}">Compendium</a>
    </nav>
    <a class="btn btn-primary" href="${prefix}quiz.html">${active === 'quiz' ? 'Restart Quiz' : 'Start Quiz'}</a>
  </div>
</header>`;
}

function renderFooter(prefix: string): string {
  return `<footer class="site-footer">
  <div class="container footer-inner">
    <div>
      <strong class="font-serif" style="font-size:1.1rem;color:var(--ink);">Infernal Compendium</strong><br />
      Lighthearted biblical &amp; medieval demon lore. Static edition—no sign-up required.
    </div>
    <div class="footer-links">
      <a href="${prefix}index.html">Overview</a>
      <a href="${prefix}compendium.html">Compendium</a>
      <a href="${prefix}quiz.html" style="color:var(--vermilion);font-weight:600;">Take the Quiz</a>
    </div>
  </div>
</footer>`;
}

function renderArtworkBlock(demon: DemonProfile, hasImage: boolean, prefix: string): string {
  if (hasImage) {
    return `<div class="plate-frame">
  <div style="position:relative;overflow:hidden;">
    <img src="${prefix}assets/images/${demon.id}.jpg" alt="${escapeHtml(demon.name)} — ${escapeHtml(demon.epithet)}" />
    <svg viewBox="0 0 300 400" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;">
      <rect x="9" y="9" width="282" height="382" fill="none" stroke="${demon.palette.gold}" stroke-width="1" stroke-opacity="0.62" />
      <rect x="14" y="14" width="272" height="372" fill="none" stroke="${demon.palette.gold}" stroke-width="0.6" stroke-opacity="0.38" />
      <ellipse cx="150" cy="200" rx="144" ry="184" fill="none" stroke="${demon.palette.gold}" stroke-width="0.65" stroke-dasharray="3 5" stroke-opacity="0.42" />
      <ellipse cx="150" cy="200" rx="156" ry="96" fill="none" stroke="${demon.palette.gold}" stroke-width="0.55" stroke-opacity="0.28" transform="rotate(-24 150 200)" />
      <ellipse cx="150" cy="200" rx="156" ry="96" fill="none" stroke="${demon.palette.gold}" stroke-width="0.55" stroke-opacity="0.24" transform="rotate(24 150 200)" />
      <path d="M14 48 Q48 48 48 14 M286 48 Q252 48 252 14 M14 352 Q48 352 48 386 M286 352 Q252 352 252 386" fill="none" stroke="${demon.palette.gold}" stroke-width="0.95" stroke-opacity="0.62" />
      <polygon points="27,22 33,32 21,32" fill="none" stroke="${demon.palette.gold}" stroke-width="0.7" stroke-opacity="0.65" />
      <polygon points="273,32 279,22 267,22" fill="none" stroke="${demon.palette.gold}" stroke-width="0.7" stroke-opacity="0.65" />
      <circle cx="150" cy="14" r="9.5" fill="${demon.palette.bgSecondary}" fill-opacity="0.78" stroke="${demon.palette.gold}" stroke-width="0.95" stroke-opacity="0.8" />
      <path d="M150 7.5 L151.8 12.2 L156.5 14 L151.8 15.8 L150 20.5 L148.2 15.8 L143.5 14 L148.2 12.2 Z" fill="${demon.palette.gold}" fill-opacity="0.95" />
      <line x1="9" y1="200" x2="23" y2="200" stroke="${demon.palette.gold}" stroke-width="0.9" stroke-opacity="0.72" />
      <line x1="277" y1="200" x2="291" y2="200" stroke="${demon.palette.gold}" stroke-width="0.9" stroke-opacity="0.72" />
      <circle cx="14" cy="200" r="3" fill="${demon.palette.bgSecondary}" stroke="${demon.palette.gold}" stroke-width="0.9" />
      <circle cx="286" cy="200" r="3" fill="${demon.palette.bgSecondary}" stroke="${demon.palette.gold}" stroke-width="0.9" />
      <path d="M144 386 A7 7 0 1 0 156 386 A5 5 0 1 1 144 386 Z" fill="${demon.palette.gold}" fill-opacity="0.75" />
    </svg>
  </div>
</div>`;
  }
  return `<div class="plate-frame">
  <!-- Drop a custom illustration at assets/images/${demon.id}.jpg and re-run npm run build:static to replace this plate -->
  <div class="medallion-plate" style="background:linear-gradient(155deg, ${demon.palette.bg} 0%, ${demon.palette.bgSecondary} 100%);color:${demon.palette.inkOnBg};padding:12px;">
    <svg viewBox="0 0 300 400" style="width:100%;height:100%;display:block;" role="img" aria-label="${escapeHtml(demon.name)} combined character and symbolic plate">
      <rect x="12" y="12" width="276" height="376" fill="none" stroke="${demon.palette.gold}" stroke-width="1.5" stroke-opacity="0.72" />
      <rect x="20" y="20" width="260" height="360" fill="none" stroke="${demon.palette.gold}" stroke-width="0.9" stroke-opacity="0.45" />
      <text x="150" y="52" text-anchor="middle" fill="${demon.palette.gold}" font-family="IBM Plex Mono, monospace" font-size="10.5" letter-spacing="2.8">${escapeHtml(demon.plateNumber.toUpperCase())}</text>
      <path d="M64 268 L64 152 Q64 74 150 74 Q236 74 236 152 L236 268 Z" fill="none" stroke="${demon.palette.gold}" stroke-width="1" stroke-opacity="0.42" />
      <circle cx="150" cy="176" r="82" fill="none" stroke="${demon.palette.gold}" stroke-width="1" stroke-dasharray="3 6" stroke-opacity="0.55" />
      <circle cx="150" cy="176" r="70" fill="rgba(246,241,231,0.08)" stroke="${demon.palette.gold}" stroke-width="1" stroke-opacity="0.55" />
      <path d="M150 186 C116 146, 80 138, 66 172 C80 184, 96 184, 108 194 C86 202, 82 220, 96 232 C116 226, 134 212, 150 202 Z" fill="${demon.palette.accent}" fill-opacity="0.62" stroke="${demon.palette.gold}" stroke-width="1.4" />
      <path d="M150 186 C184 146, 220 138, 234 172 C220 184, 204 184, 192 194 C214 202, 218 220, 204 232 C184 226, 166 212, 150 202 Z" fill="${demon.palette.accent}" fill-opacity="0.62" stroke="${demon.palette.gold}" stroke-width="1.4" />
      <path d="M96 266 C100 222, 120 202, 150 202 C180 202, 200 222, 204 266 Z" fill="${demon.palette.bgSecondary}" stroke="${demon.palette.gold}" stroke-width="1.8" />
      <path d="M134 146 C120 124, 118 112, 126 102 C128 118, 134 130, 142 142 Z" fill="${demon.palette.gold}" fill-opacity="0.9" />
      <path d="M166 146 C180 124, 182 112, 174 102 C172 118, 166 130, 158 142 Z" fill="${demon.palette.gold}" fill-opacity="0.9" />
      <ellipse cx="150" cy="164" rx="26" ry="32" fill="#f6f1e7" fill-opacity="0.16" stroke="${demon.palette.gold}" stroke-width="1.8" />
      <ellipse cx="140" cy="160" rx="4" ry="2.2" fill="#fbe29f" />
      <ellipse cx="160" cy="160" rx="4" ry="2.2" fill="#fbe29f" />
      <path d="M142 178 Q150 183 158 177" fill="none" stroke="${demon.palette.gold}" stroke-width="1.4" stroke-linecap="round" />
      <circle cx="150" cy="232" r="16" fill="${demon.palette.accent}" fill-opacity="0.72" stroke="${demon.palette.gold}" stroke-width="1.4" />
      <text x="150" y="238" text-anchor="middle" fill="${demon.palette.gold}" font-family="Cormorant Garamond, Georgia, serif" font-size="18" font-weight="600">${escapeHtml(demon.name.charAt(0))}</text>
      <line x1="64" y1="292" x2="236" y2="292" stroke="${demon.palette.gold}" stroke-width="1" stroke-opacity="0.55" />
      <text x="150" y="328" text-anchor="middle" fill="${demon.palette.inkOnBg}" font-family="Cormorant Garamond, Georgia, serif" font-size="29" font-weight="600">${escapeHtml(demon.name)}</text>
      <text x="150" y="352" text-anchor="middle" fill="${demon.palette.gold}" font-family="Cormorant Garamond, Georgia, serif" font-style="italic" font-size="13.5">${escapeHtml(demon.tradition)}</text>
    </svg>
  </div>
</div>`;
}

function renderPageShell(params: {
  title: string;
  description: string;
  body: string;
  active: 'home' | 'quiz' | 'compendium';
  prefix: string;
  scripts?: string;
}): string {
  const { title, description, body, active, prefix, scripts = '' } = params;
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,400;1,500;1,600&family=DM+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="${prefix}styles.css" />
</head>
<body>
${renderHeader(active, prefix)}
<main>
${body}
</main>
${renderFooter(prefix)}
${scripts}
</body>
</html>
`;
}

function renderQuizScript(): string {
  return `(function () {
  var dataEl = document.getElementById('infernal-quiz-data');
  if (!dataEl) return;
  var payload = JSON.parse(dataEl.textContent || '{}');
  var questions = payload.questions || [];
  var demons = payload.demons || [];
  var traitKeys = ['grandiosity', 'machiavellianism', 'spite', 'indolence', 'pedantry', 'appetite'];
  var letters = ['A', 'B', 'C', 'D'];

  var currentIndex = 0;
  var answers = {};
  var mount = document.getElementById('quiz-app');

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function scoreQuiz() {
    var raw = { grandiosity: 46, machiavellianism: 46, spite: 46, indolence: 46, pedantry: 46, appetite: 46 };
    var bonus = {};
    demons.forEach(function (d) { bonus[d.id] = 0; });

    questions.forEach(function (q) {
      var chosenId = answers[q.id];
      var opt = q.options.find(function (o) { return o.id === chosenId; });
      if (!opt) return;
      traitKeys.forEach(function (k) { raw[k] += (opt.traits && opt.traits[k]) || 0; });
      if (opt.affinities) {
        Object.keys(opt.affinities).forEach(function (id) {
          bonus[id] = (bonus[id] || 0) + (opt.affinities[id] || 0);
        });
      }
    });

    var userTraits = {};
    traitKeys.forEach(function (k) {
      userTraits[k] = Math.round(clamp((raw[k] - 58) * 1.12 + 56, 14, 98));
    });

    var ranked = demons.map(function (d) {
      var distSq = 0, dot = 0, magA = 0, magB = 0;
      traitKeys.forEach(function (k) {
        var a = userTraits[k];
        var b = d.traits[k];
        var diff = a - b;
        distSq += diff * diff;
        dot += a * b;
        magA += a * a;
        magB += b * b;
      });
      var rmse = Math.sqrt(distSq / traitKeys.length);
      var euclideanSim = Math.max(0, 100 - rmse * 1.15);
      var cosineSim = (dot / (Math.sqrt(magA) * Math.sqrt(magB) || 1)) * 100;
      var score = euclideanSim * 0.42 + cosineSim * 0.25 + (bonus[d.id] || 0) * 0.88;
      return { demon: d, score: score };
    }).sort(function (a, b) { return b.score - a.score; });

    var primary = ranked[0];
    var runnerUp = ranked[1];
    var matchPercent = Math.round(clamp(78 + (primary.score - 62) * 0.36, 79, 98));
    var flair = Math.round(clamp(userTraits.grandiosity * 0.65 + userTraits.appetite * 0.35, 18, 98));
    var guile = Math.round(clamp(userTraits.machiavellianism * 0.68 + userTraits.indolence * 0.32, 18, 98));
    var petty = Math.round(clamp(userTraits.spite * 0.52 + userTraits.pedantry * 0.48, 18, 98));

    return {
      demonId: primary.demon.id,
      demonName: primary.demon.name,
      rewardJsonUrl: './rewards/' + primary.demon.id + '.json',
      rewardPageUrl: './rewards/' + primary.demon.id + '.html',
      runnerUpId: runnerUp.demon.id,
      matchPercent: matchPercent,
      flair: flair,
      guile: guile,
      petty: petty,
      traits: userTraits,
    };
  }

  function submitResultToRewardFetch() {
    var result = scoreQuiz();
    mount.innerHTML =
      '<div class="quiz-card status-box">' +
        '<div class="spinner"></div>' +
        '<p class="eyebrow">Fetching your reward dossier</p>' +
        '<h1 style="margin-top:10px;">Auditing your petty impulses…</h1>' +
        '<p class="quiz-footnote" style="margin-bottom:0;">Loading ' + result.rewardJsonUrl + ' with your personalized scores.</p>' +
      '</div>';

    // Submit computed quiz results into sessionStorage and fetch the separate reward JSON file
    try {
      window.sessionStorage.setItem('infernal_last_result', JSON.stringify(result));
    } catch (e) {}

    fetch(result.rewardJsonUrl, { cache: 'no-cache' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (rewardData) {
        try {
          window.sessionStorage.setItem('infernal_reward_payload_' + result.demonId, JSON.stringify(rewardData));
        } catch (e) {}
        var params = new URLSearchParams({
          match: String(result.matchPercent),
          flair: String(result.flair),
          guile: String(result.guile),
          petty: String(result.petty),
          runner: result.runnerUpId,
          t: traitKeys.map(function (k) { return result.traits[k]; }).join(','),
        });
        window.location.href = result.rewardPageUrl + '?' + params.toString();
      })
      .catch(function () {
        // Fallback: still navigate straight to the static HTML reward page
        window.location.href = result.rewardPageUrl + '?match=' + encodeURIComponent(result.matchPercent);
      });
  }

  function render() {
    var q = questions[currentIndex];
    var pct = Math.max(4, Math.round(((currentIndex) / questions.length) * 100));
    var optionsHtml = q.options.map(function (opt, idx) {
      var selected = answers[q.id] === opt.id ? ' selected' : '';
      return (
        '<button type="button" class="option-btn' + selected + '" data-opt="' + opt.id + '">' +
          '<span class="option-key">' + letters[idx] + '</span>' +
          '<span>' + opt.label.replace(/</g, '&lt;') + '</span>' +
        '</button>'
      );
    }).join('');

    mount.innerHTML =
      '<div class="progress-meta">' +
        '<button type="button" id="quiz-back" class="text-link" style="background:none;border-top:0;border-left:0;border-right:0;cursor:pointer;">' +
          (currentIndex === 0 ? 'Back to overview' : 'Previous question') +
        '</button>' +
        '<span class="font-mono">Question ' + String(currentIndex + 1).padStart(2, '0') + ' of ' + String(questions.length).padStart(2, '0') + '</span>' +
      '</div>' +
      '<div class="progress-track"><div class="progress-fill" style="width:' + pct + '%"></div></div>' +
      '<div class="quiz-card">' +
        '<p class="eyebrow eyebrow-accent">' + q.kicker.replace(/</g, '&lt;') + '</p>' +
        '<h1>' + q.prompt.replace(/</g, '&lt;') + '</h1>' +
        '<p class="quiz-footnote">' + q.footnote.replace(/</g, '&lt;') + '</p>' +
        '<div class="options-list">' + optionsHtml + '</div>' +
      '</div>';

    document.getElementById('quiz-back').addEventListener('click', function () {
      if (currentIndex > 0) {
        currentIndex -= 1;
        render();
      } else {
        window.location.href = './index.html';
      }
    });

    Array.prototype.slice.call(mount.querySelectorAll('.option-btn')).forEach(function (btn) {
      btn.addEventListener('click', function () {
        answers[q.id] = btn.getAttribute('data-opt');
        btn.classList.add('selected');
        window.setTimeout(function () {
          if (currentIndex < questions.length - 1) {
            currentIndex += 1;
            render();
          } else {
            submitResultToRewardFetch();
          }
        }, 160);
      });
    });
  }

  render();
})();
`;
}

function renderRewardScript(): string {
  return `(function () {
  var bodyEl = document.querySelector('[data-demon-id]');
  if (!bodyEl) return;
  var demonId = bodyEl.getAttribute('data-demon-id');
  var params = new URLSearchParams(window.location.search);

  // Hydrate reward JSON via fetch so edits to rewards/<id>.json appear automatically
  fetch('./' + demonId + '.json', { cache: 'no-cache' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (data) {
      if (!data) return;
      var qEl = document.getElementById('reward-quote');
      if (qEl && data.quote) qEl.textContent = '“' + data.quote + '”';
      var eEl = document.getElementById('reward-essay');
      if (eEl && data.psychologyEssay) eEl.textContent = data.psychologyEssay;
      var sEl = document.getElementById('reward-share-line');
      if (sEl && data.shareLine) sEl.textContent = '“' + data.shareLine + '”';
      var copyBtn = document.getElementById('copy-share-btn');
      if (copyBtn) {
        copyBtn.setAttribute('data-share', (data.shareLine || '') + ' ' + window.location.href);
      }
    })
    .catch(function () {});

  // Apply personalized scores passed from quiz submission
  var match = params.get('match');
  var flair = params.get('flair');
  var guile = params.get('guile');
  var petty = params.get('petty');
  var tRaw = params.get('t');

  if (match) {
    var mEl = document.getElementById('match-badge');
    if (mEl) mEl.textContent = match + '% canon match';
  }
  if (flair && guile && petty) {
    var fEl = document.getElementById('triad-flair');
    var gEl = document.getElementById('triad-guile');
    var pEl = document.getElementById('triad-petty');
    if (fEl) fEl.textContent = flair + '%';
    if (gEl) gEl.textContent = guile + '%';
    if (pEl) pEl.textContent = petty + '%';
  }
  if (tRaw) {
    var vals = tRaw.split(',').map(function (n) { return parseInt(n, 10); });
    var keys = ['grandiosity', 'machiavellianism', 'spite', 'indolence', 'pedantry', 'appetite'];
    keys.forEach(function (k, i) {
      var val = vals[i];
      if (!isNaN(val)) {
        var fill = document.getElementById('bar-' + k);
        var lbl = document.getElementById('val-' + k);
        if (fill) fill.style.width = Math.max(4, Math.min(100, val)) + '%';
        if (lbl) lbl.textContent = val + '%';
      }
    });
    var heading = document.getElementById('trait-section-heading');
    if (heading) heading.textContent = 'Your six-axis profile';
  }

  var copyBtn = document.getElementById('copy-share-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var txt = copyBtn.getAttribute('data-share') || window.location.href;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () {
          copyBtn.textContent = 'Copied share link';
          window.setTimeout(function () { copyBtn.textContent = 'Copy share text'; }, 2000);
        });
      }
    });
  }
})();
`;
}

function build(): void {
  ensureCleanDir(OUT_DIR);
  fs.mkdirSync(REWARDS_DIR, { recursive: true });
  fs.mkdirSync(IMAGES_DIR, { recursive: true });

  const imageExistsMap = new Map<string, boolean>();
  for (const demon of DEMONS) {
    let copied = false;
    if (demon.imagePath) {
      const src = path.join(ROOT, demon.imagePath.replace(/^\//, ''));
      if (fs.existsSync(src)) {
        fs.copyFileSync(src, path.join(IMAGES_DIR, `${demon.id}.jpg`));
        copied = true;
      }
    }
    imageExistsMap.set(demon.id, copied);
  }

  // Write static assets
  fs.writeFileSync(path.join(OUT_DIR, 'styles.css'), renderStylesCss(), 'utf8');
  fs.writeFileSync(path.join(OUT_DIR, 'quiz.js'), renderQuizScript(), 'utf8');
  fs.writeFileSync(path.join(REWARDS_DIR, 'reward.js'), renderRewardScript(), 'utf8');

  // Write separate JSON reward file for each demon + index manifest
  const manifest = DEMONS.map((d) => {
    const hasImage = Boolean(imageExistsMap.get(d.id));
    const rewardJson = {
      id: d.id,
      plateNumber: d.plateNumber,
      folioRef: d.folioRef,
      name: d.name,
      epithet: d.epithet,
      tradition: d.tradition,
      sourceText: d.sourceText,
      summary: d.summary,
      psychologyEssay: d.psychologyEssay,
      canonQuirk: d.canonQuirk,
      modernHabitat: d.modernHabitat,
      tellTaleSign: d.tellTaleSign,
      darkTriadRead: d.darkTriadRead,
      bestAllyId: d.bestAllyId,
      archRivalId: d.archRivalId,
      shareLine: d.shareLine,
      quote: d.quote,
      image: hasImage ? `./assets/images/${d.id}.jpg` : null,
      illustrationSlot: `assets/images/${d.id}.jpg`,
      palette: d.palette,
      traits: d.traits,
      rewardPage: `./rewards/${d.id}.html`,
    };
    fs.writeFileSync(
      path.join(REWARDS_DIR, `${d.id}.json`),
      JSON.stringify(rewardJson, null, 2),
      'utf8'
    );
    return {
      id: d.id,
      name: d.name,
      epithet: d.epithet,
      tradition: d.tradition,
      plateNumber: d.plateNumber,
      image: hasImage ? `./assets/images/${d.id}.jpg` : null,
      rewardJson: `./rewards/${d.id}.json`,
      rewardPage: `./rewards/${d.id}.html`,
    };
  });

  fs.writeFileSync(
    path.join(REWARDS_DIR, 'index.json'),
    JSON.stringify(manifest, null, 2),
    'utf8'
  );

  // Build individual reward HTML file for each demon
  const demonById = Object.fromEntries(DEMONS.map((d) => [d.id, d]));
  for (const demon of DEMONS) {
    const hasImage = Boolean(imageExistsMap.get(demon.id));
    const ally = demonById[demon.bestAllyId];
    const rival = demonById[demon.archRivalId];
    const defaultFlair = Math.round(demon.traits.grandiosity * 0.65 + demon.traits.appetite * 0.35);
    const defaultGuile = Math.round(demon.traits.machiavellianism * 0.68 + demon.traits.indolence * 0.32);
    const defaultPetty = Math.round(demon.traits.spite * 0.52 + demon.traits.pedantry * 0.48);

    const traitBarsHtml = (Object.keys(TRAIT_META) as TraitKey[])
      .map((key) => {
        const val = demon.traits[key];
        const color =
          key === 'spite'
            ? 'var(--vermilion)'
            : key === 'pedantry' || key === 'indolence'
            ? 'var(--lapis)'
            : key === 'appetite'
            ? 'var(--ochre)'
            : 'var(--malachite)';
        return `<div class="trait-row">
  <div class="trait-row-head"><span>${escapeHtml(TRAIT_META[key].label)}</span><span id="val-${key}">${val}%</span></div>
  <div class="trait-track"><div id="bar-${key}" class="trait-fill" style="width:${val}%;background:${color};"></div></div>
</div>`;
      })
      .join('\n');

    const body = `<article class="container section" data-demon-id="${escapeHtml(demon.id)}">
  <div class="ribbon">
    <div class="font-mono">
      <span style="color:var(--vermilion);">${escapeHtml(demon.plateNumber)}</span> · ${escapeHtml(demon.tradition)} · <span id="match-badge">Canon dossier</span>
    </div>
    <a class="text-link" href="../quiz.html">Retake the quiz</a>
  </div>

  <div class="reward-hero">
    <div>
      ${renderArtworkBlock(demon, hasImage, '../')}
      <p class="font-serif" style="font-style:italic;font-size:0.78rem;color:var(--ink-soft);margin-top:10px;">
        Provenance: ${escapeHtml(demon.sourceText)}
      </p>
      <div class="actions-row" style="margin-top:16px;">
        <button id="copy-share-btn" type="button" class="btn btn-primary" data-share="${escapeHtml(demon.shareLine)}">Copy share text</button>
        <a class="btn btn-secondary" href="../compendium.html">All ${DEMONS.length} demons</a>
      </div>
    </div>

    <div>
      <p class="eyebrow">Your Canon Match</p>
      <h1 class="reward-name">${escapeHtml(demon.name)}</h1>
      <p class="reward-epithet">${escapeHtml(demon.epithet)}</p>
      <p style="font-size:1.05rem;color:var(--ink);margin:0;">${escapeHtml(demon.summary)}</p>
      <blockquote id="reward-quote" class="quote-block">“${escapeHtml(demon.quote)}”</blockquote>

      <div class="triad-grid">
        <div>
          <div class="triad-label">Theatrical Flair</div>
          <div id="triad-flair" class="triad-val">${defaultFlair}%</div>
        </div>
        <div>
          <div class="triad-label">Strategic Guile</div>
          <div id="triad-guile" class="triad-val">${defaultGuile}%</div>
        </div>
        <div>
          <div class="triad-label">Petty Precision</div>
          <div id="triad-petty" class="triad-val">${defaultPetty}%</div>
        </div>
      </div>

      <h2 class="font-serif" style="font-size:1.6rem;margin:0 0 10px;">Psychological dossier</h2>
      <p id="reward-essay" class="drop-cap" style="font-size:0.96rem;color:var(--ink-muted);max-width:65ch;">
        ${escapeHtml(demon.psychologyEssay)}
      </p>
    </div>
  </div>

  <div class="details-split">
    <div>
      <h2 id="trait-section-heading" class="font-serif" style="font-size:1.9rem;margin:0 0 20px;">Canon trait signature</h2>
      ${traitBarsHtml}
    </div>
    <div>
      <h2 class="font-serif" style="font-size:1.9rem;margin:0 0 20px;">Dark-triad field notes</h2>
      <dl class="notes-dl">
        <div class="notes-item"><dt>Charm strategy</dt><dd>${escapeHtml(demon.darkTriadRead.charmStrategy)}</dd></div>
        <div class="notes-item"><dt>Petty superpower</dt><dd>${escapeHtml(demon.darkTriadRead.pettySuperpower)}</dd></div>
        <div class="notes-item"><dt>Self-sabotage loop</dt><dd>${escapeHtml(demon.darkTriadRead.selfSabotage)}</dd></div>
        <div class="notes-item"><dt>Canon lore quirk</dt><dd>${escapeHtml(demon.canonQuirk)}</dd></div>
        <div class="notes-item"><dt>Modern habitat</dt><dd>${escapeHtml(demon.modernHabitat)}</dd></div>
        <div class="notes-item"><dt>Dead giveaway</dt><dd>${escapeHtml(demon.tellTaleSign)}</dd></div>
      </dl>
      <div class="actions-row" style="margin-top:24px;">
        ${ally ? `<a class="text-link" href="./${ally.id}.html">Closest ally: ${escapeHtml(ally.name)}</a>` : ''}
        ${rival ? `<a class="text-link" href="./${rival.id}.html">Arch-rival: ${escapeHtml(rival.name)}</a>` : ''}
      </div>
    </div>
  </div>

  <div style="border:1px solid var(--rule);background:var(--vellum-card);padding:24px;border-radius:2px;">
    <p class="eyebrow">Ready-made bragging rights</p>
    <p id="reward-share-line" class="font-serif" style="font-style:italic;font-size:1.3rem;margin:8px 0 0;">“${escapeHtml(demon.shareLine)}”</p>
  </div>
</article>`;

    fs.writeFileSync(
      path.join(REWARDS_DIR, `${demon.id}.html`),
      renderPageShell({
        title: `${demon.name} — Infernal Compendium Reward`,
        description: `${demon.name}: ${demon.epithet}. ${demon.summary}`,
        body,
        active: 'compendium',
        prefix: '../',
        scripts: `<script src="./reward.js" defer></script>`,
      }),
      'utf8'
    );
  }

  // Build index.html (Landing page)
  const titivillus = demonById['titivillus'];
  const azazel = demonById['azazel'];
  const lucifer = demonById['lucifer'];
  const featured = DEMONS.filter((d) => Boolean(imageExistsMap.get(d.id)));

  const indexBody = `<section class="container">
  <div class="hero">
    <div>
      <p class="eyebrow">Illustrated Personality Rubric · ${DEMONS.length} Canon &amp; Pop-Culture Figures</p>
      <h1>Which biblical or pop-culture demon matches your motives?</h1>
      <p class="lead">
        Forget generic “cunning trickster foxes” and gloomy woodcuts. Answer fourteen everyday
        questions packed with subtle psychological trickery to meet your match—from Titivillus
        and cosmic Azazel to Lucifer, Crowley, Buer, and Stolas.
      </p>
      <div class="actions-row">
        <a class="btn btn-primary" href="./quiz.html">Start the Quiz</a>
        <a class="text-link" href="./compendium.html">Browse all ${DEMONS.length} demons</a>
      </div>
    </div>

    <div class="triptych">
      <a href="./rewards/azazel.html">
        ${renderArtworkBlock(azazel, Boolean(imageExistsMap.get('azazel')), './')}
        <div class="triptych-caption">Azazel</div>
        <div class="triptych-sub">Plate XII</div>
      </a>
      <a class="triptych-center" href="./rewards/titivillus.html">
        ${renderArtworkBlock(titivillus, Boolean(imageExistsMap.get('titivillus')), './')}
        <div class="triptych-caption">Titivillus</div>
        <div class="triptych-sub" style="color:var(--vermilion);">Plate I · Featured</div>
      </a>
      <a href="./rewards/lucifer.html">
        ${renderArtworkBlock(lucifer, Boolean(imageExistsMap.get('lucifer')), './')}
        <div class="triptych-caption">Lucifer</div>
        <div class="triptych-sub">Plate XVII</div>
      </a>
    </div>
  </div>

  <div class="ribbon">
    <div><span class="font-mono">${DEMONS.length} unique figures</span> · 14 everyday questions · ${featured.length} painted portraits</div>
    <div class="font-mono">Standalone static edition · Direct link friendly</div>
  </div>
</section>

<section class="container section">
  <div class="section-header">
    <div>
      <p class="eyebrow">Painted Gallery · ${featured.length} Esoteric Pretty-Monster Plates</p>
      <h2>Twenty-three painted portraits uniting pretty monsters &amp; esoteric lore</h2>
    </div>
    <a class="text-link" href="./compendium.html">View all ${DEMONS.length} separate reward pages</a>
  </div>
  <div class="grid-3">
    ${featured
      .map(
        (d) => `<a class="demon-card" href="./rewards/${d.id}.html">
      ${renderArtworkBlock(d, Boolean(imageExistsMap.get(d.id)), './')}
      <div class="meta">${escapeHtml(d.plateNumber)} · ${escapeHtml(d.tradition)}</div>
      <h3>${escapeHtml(d.name)}</h3>
      <p class="epithet">${escapeHtml(d.epithet)}</p>
    </a>`
      )
      .join('\n')}
  </div>
</section>`;

  fs.writeFileSync(
    path.join(OUT_DIR, 'index.html'),
    renderPageShell({
      title: 'Infernal Compendium — Biblical & Pop-Culture Demon Personality Quiz',
      description: 'A lighthearted, darkly funny biblical, medieval, and pop-culture demon personality quiz. No sign-up required.',
      body: indexBody,
      active: 'home',
      prefix: './',
    }),
    'utf8'
  );

  // Build compendium.html
  const compendiumBody = `<section class="container section">
  <div class="section-header">
    <div>
      <p class="eyebrow">Complete Archive · ${DEMONS.length} Separate Reward Pages</p>
      <h1>The Illuminated Compendium</h1>
    </div>
  </div>
  <div class="filter-bar" role="tablist" aria-label="Filter demons by tradition">
    ${['All', 'Biblical', 'Apocryphal', 'Medieval Lore', 'Grimoire', 'Pop Culture']
      .map(
        (tab, i) =>
          `<button type="button" class="filter-btn${i === 0 ? ' active' : ''}" data-filter="${escapeHtml(tab)}">${escapeHtml(tab)}</button>`
      )
      .join('')}
  </div>
  <div class="grid-4" id="compendium-grid">
    ${DEMONS.map(
      (d) => `<a class="demon-card" href="./rewards/${d.id}.html" data-tradition="${escapeHtml(d.tradition)}">
      ${renderArtworkBlock(d, Boolean(imageExistsMap.get(d.id)), './')}
      <div class="meta">${escapeHtml(d.plateNumber)} · ${escapeHtml(d.tradition)}</div>
      <h3>${escapeHtml(d.name)}</h3>
      <p class="epithet">${escapeHtml(d.epithet)}</p>
    </a>`
    ).join('\n')}
  </div>
</section>`;

  const filterScript = `<script>
(function () {
  var btns = document.querySelectorAll('.filter-btn');
  var cards = document.querySelectorAll('#compendium-grid .demon-card');
  btns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');
      btns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      cards.forEach(function (card) {
        var match = filter === 'All' || card.getAttribute('data-tradition') === filter;
        card.style.display = match ? 'flex' : 'none';
      });
    });
  });
})();
</script>`;

  fs.writeFileSync(
    path.join(OUT_DIR, 'compendium.html'),
    renderPageShell({
      title: 'Compendium — All 16 Canon Demons',
      description: 'Browse all 16 biblical, apocryphal, medieval, and grimoire demon reward pages.',
      body: compendiumBody,
      active: 'compendium',
      prefix: './',
      scripts: filterScript,
    }),
    'utf8'
  );

  // Build quiz.html with ALL demon scoring vectors and questions encoded directly on page
  const encodedQuizPayload = {
    questions: QUIZ_QUESTIONS,
    demons: DEMONS.map((d) => ({
      id: d.id,
      name: d.name,
      traits: d.traits,
    })),
  };

  const quizBody = `<section class="container quiz-wrap">
  <div id="quiz-app">
    <noscript>
      <div class="quiz-card">
        <h1>JavaScript is required for scoring</h1>
        <p class="quiz-footnote">Enable JavaScript to take the interactive quiz, or browse all 16 demon reward pages directly in the Compendium.</p>
        <a class="btn btn-primary" href="./compendium.html">Browse Compendium</a>
      </div>
    </noscript>
  </div>
</section>
<script type="application/json" id="infernal-quiz-data">${safeJsonForScript(encodedQuizPayload)}</script>`;

  fs.writeFileSync(
    path.join(OUT_DIR, 'quiz.html'),
    renderPageShell({
      title: 'Take the Quiz — Infernal Compendium',
      description: 'Answer 12 oddly psychological questions to fetch your personalized canon demon reward.',
      body: quizBody,
      active: 'quiz',
      prefix: './',
      scripts: `<script src="./quiz.js" defer></script>`,
    }),
    'utf8'
  );

  // Write .nojekyll so GitHub Pages serves everything cleanly
  fs.writeFileSync(path.join(OUT_DIR, '.nojekyll'), '', 'utf8');

  // Write helpful README inside static-site/
  fs.writeFileSync(
    path.join(OUT_DIR, 'README.md'),
    `# Infernal Compendium — Static Site Export

This folder is a self-contained static website with zero backend and zero sign-up required.

## Structure
- \`index.html\` — Landing page
- \`quiz.html\` — Interactive quiz with all demon scoring vectors encoded directly on the page (\`<script type="application/json" id="infernal-quiz-data">\`). Submitting the quiz calls \`fetch('./rewards/<demon-id>.json')\` and opens \`rewards/<demon-id>.html\` with personalized scores.
- \`compendium.html\` — Filterable gallery linking to all 16 separate reward pages
- \`rewards/<demon-id>.html\` — 16 separate static HTML reward pages
- \`rewards/<demon-id>.json\` — 16 separate JSON reward payloads fetched by JavaScript
- \`assets/images/<demon-id>.jpg\` — Full-color demon illustrations

## Adding More Illustrations
To replace any of the 10 illuminated medallion plates (e.g., \`buer\`, \`stolas\`, \`paimon\`) with a custom painting:
1. Place the image at \`assets/images/<demon-id>.jpg\` (matching the demon ID, e.g., \`assets/images/buer.jpg\`).
2. Re-run \`npm run build:static\` from the project root (or update \`rewards/<demon-id>.json\` and \`rewards/<demon-id>.html\`).

## Automated GitHub Pages Pipeline
Every push to \`main\` triggers \`.github/workflows/deploy-pages.yml\`, which rebuilds \`static-site/\` and publishes it automatically to GitHub Pages.
`,
    'utf8'
  );

  console.log(
    `Static site exported to ${OUT_DIR}: index.html, quiz.html, compendium.html, ${DEMONS.length} reward HTML files, ${DEMONS.length} reward JSON files, ${Array.from(imageExistsMap.values()).filter(Boolean).length} painted illustrations.`
  );
}

build();
