import { DEMON_BY_ID, DEMONS } from '../data/demons';
import { QUIZ_QUESTIONS } from '../data/questions';
import type {
  DemonProfile,
  MedallionKind,
  QuizResult,
  SavedSummoning,
  TraitKey,
  TraitVector,
} from '../types/demon';

const TRAIT_KEYS: TraitKey[] = [
  'grandiosity',
  'machiavellianism',
  'spite',
  'indolence',
  'pedantry',
  'appetite',
];

const STORAGE_KEY = 'infernal_compendium_history_v1';

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export function calculateQuizResult(answers: Record<string, string>): QuizResult {
  const rawTraits: TraitVector = {
    grandiosity: 46,
    machiavellianism: 46,
    spite: 46,
    indolence: 46,
    pedantry: 46,
    appetite: 46,
  };

  const affinityBonus: Record<MedallionKind, number> = DEMONS.reduce(
    (acc, d) => {
      acc[d.id] = 0;
      return acc;
    },
    {} as Record<MedallionKind, number>
  );

  for (const question of QUIZ_QUESTIONS) {
    const chosenId = answers[question.id];
    const option = question.options.find((opt) => opt.id === chosenId);
    if (!option) continue;

    for (const key of TRAIT_KEYS) {
      rawTraits[key] += option.traits[key] ?? 0;
    }

    if (option.affinities) {
      for (const [demonId, weight] of Object.entries(option.affinities)) {
        const key = demonId as MedallionKind;
        affinityBonus[key] = (affinityBonus[key] ?? 0) + (weight ?? 0);
      }
    }
  }

  // Normalize user trait profile into a readable 14-98 range
  const userTraits: TraitVector = { ...rawTraits };
  for (const key of TRAIT_KEYS) {
    // Spread scores gently so distinct psychological profiles feel expressive
    const centered = (rawTraits[key] - 58) * 1.12 + 56;
    userTraits[key] = Math.round(clamp(centered, 14, 98));
  }

  const ranked = DEMONS.map((demon) => {
    let distSq = 0;
    let dot = 0;
    let magA = 0;
    let magB = 0;

    for (const key of TRAIT_KEYS) {
      const a = userTraits[key];
      const b = demon.traits[key];
      const diff = a - b;
      distSq += diff * diff;
      dot += a * b;
      magA += a * a;
      magB += b * b;
    }

    const rmse = Math.sqrt(distSq / TRAIT_KEYS.length);
    const euclideanSim = Math.max(0, 100 - rmse * 1.15);
    const cosineSim = (dot / (Math.sqrt(magA) * Math.sqrt(magB) || 1)) * 100;
    const bonus = affinityBonus[demon.id] ?? 0;

    const combined = euclideanSim * 0.42 + cosineSim * 0.25 + bonus * 0.88;
    return {
      demon,
      score: combined,
      rmse,
    };
  }).sort((a, b) => b.score - a.score);

  const topScore = ranked[0]?.score ?? 80;
  const toMatchPercent = (entry: { score: number }, index: number) => {
    if (index === 0) {
      return Math.round(clamp(78 + (entry.score - 62) * 0.36, 79, 98));
    }
    const delta = Math.max(1, topScore - entry.score);
    return Math.round(clamp(94 - delta * 1.25 - index * 3, 48, 93));
  };

  const primary = {
    demon: ranked[0].demon,
    score: ranked[0].score,
    matchPercent: toMatchPercent(ranked[0], 0),
  };
  const runnerUp = {
    demon: ranked[1].demon,
    score: ranked[1].score,
    matchPercent: Math.min(primary.matchPercent - 3, toMatchPercent(ranked[1], 1)),
  };
  const third = {
    demon: ranked[2].demon,
    score: ranked[2].score,
    matchPercent: Math.min(runnerUp.matchPercent - 3, toMatchPercent(ranked[2], 2)),
  };

  const nemesis =
    DEMON_BY_ID[primary.demon.archRivalId] ?? ranked[ranked.length - 1].demon;

  const darkTriad = {
    narcissisticFlair: Math.round(
      clamp(userTraits.grandiosity * 0.65 + userTraits.appetite * 0.35, 18, 98)
    ),
    strategicGuile: Math.round(
      clamp(userTraits.machiavellianism * 0.68 + userTraits.indolence * 0.32, 18, 98)
    ),
    pettyPrecision: Math.round(
      clamp(userTraits.spite * 0.52 + userTraits.pedantry * 0.48, 18, 98)
    ),
  };

  const dominantAxis = [...TRAIT_KEYS].sort(
    (a, b) => userTraits[b] - userTraits[a]
  )[0];

  const summaryMap: Record<TraitKey, string> = {
    grandiosity: 'High theatrical magnetism, zero tolerance for dim fluorescent energy.',
    machiavellianism: 'Reads the room like a board charter and smiles while adjusting the terms.',
    spite: 'Long memory, serene exterior, devastatingly accurate receipts.',
    indolence: 'Genius-level allergy to wasted effort disguised as unhurried grace.',
    pedantry: 'Immaculate standards, lethal eye for typos, quietly amused by sloppy confidence.',
    appetite: 'Unapologetic connoisseur of velvet, rich plots, and second helpings.',
  };

  return {
    primary,
    runnerUp,
    third,
    nemesis,
    userTraits,
    darkTriad,
    archetypeSummary: summaryMap[dominantAxis],
    completedAt: new Date().toISOString(),
  };
}

export function buildResultFromSaved(saved: SavedSummoning): QuizResult {
  const primaryDemon = DEMON_BY_ID[saved.demonId] ?? DEMONS[0];
  const runnerUpDemon = DEMON_BY_ID[saved.runnerUpId] ?? DEMONS[1];
  const thirdDemon =
    DEMON_BY_ID[primaryDemon.bestAllyId] && primaryDemon.bestAllyId !== runnerUpDemon.id
      ? DEMON_BY_ID[primaryDemon.bestAllyId]
      : DEMONS.find((d) => d.id !== primaryDemon.id && d.id !== runnerUpDemon.id) ?? DEMONS[2];

  const darkTriad = {
    narcissisticFlair: Math.round(
      clamp(saved.userTraits.grandiosity * 0.65 + saved.userTraits.appetite * 0.35, 18, 98)
    ),
    strategicGuile: Math.round(
      clamp(saved.userTraits.machiavellianism * 0.68 + saved.userTraits.indolence * 0.32, 18, 98)
    ),
    pettyPrecision: Math.round(
      clamp(saved.userTraits.spite * 0.52 + saved.userTraits.pedantry * 0.48, 18, 98)
    ),
  };

  const dominantAxis = [...TRAIT_KEYS].sort(
    (a, b) => saved.userTraits[b] - saved.userTraits[a]
  )[0];

  const summaryMap: Record<TraitKey, string> = {
    grandiosity: 'High theatrical magnetism, zero tolerance for dim fluorescent energy.',
    machiavellianism: 'Reads the room like a board charter and smiles while adjusting the terms.',
    spite: 'Long memory, serene exterior, devastatingly accurate receipts.',
    indolence: 'Genius-level allergy to wasted effort disguised as unhurried grace.',
    pedantry: 'Immaculate standards, lethal eye for typos, quietly amused by sloppy confidence.',
    appetite: 'Unapologetic connoisseur of velvet, rich plots, and second helpings.',
  };

  return {
    primary: {
      demon: primaryDemon,
      score: saved.matchPercent,
      matchPercent: saved.matchPercent,
    },
    runnerUp: {
      demon: runnerUpDemon,
      score: Math.max(50, saved.matchPercent - 7),
      matchPercent: Math.max(50, saved.matchPercent - 7),
    },
    third: {
      demon: thirdDemon,
      score: Math.max(44, saved.matchPercent - 14),
      matchPercent: Math.max(44, saved.matchPercent - 14),
    },
    nemesis: DEMON_BY_ID[primaryDemon.archRivalId] ?? DEMONS[0],
    userTraits: saved.userTraits,
    darkTriad,
    archetypeSummary: summaryMap[dominantAxis],
    completedAt: saved.completedAt,
  };
}

export function loadSavedHistory(): SavedSummoning[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as SavedSummoning[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item) => item && item.demonId && DEMON_BY_ID[item.demonId]);
  } catch {
    return [];
  }
}

export function saveSummoningToHistory(result: QuizResult): SavedSummoning[] {
  const entry: SavedSummoning = {
    id: `sum_${Date.now()}`,
    demonId: result.primary.demon.id,
    runnerUpId: result.runnerUp.demon.id,
    matchPercent: result.primary.matchPercent,
    userTraits: result.userTraits,
    completedAt: result.completedAt,
  };
  const existing = loadSavedHistory();
  const next = [entry, ...existing].slice(0, 24);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota errors
  }
  return next;
}

export function clearSavedHistory(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 5
): number {
  const words = text.split(' ');
  let line = '';
  let currentY = y;
  let count = 0;

  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && i > 0) {
      count += 1;
      if (count >= maxLines) {
        ctx.fillText(line.trim() + '…', x, currentY);
        return currentY + lineHeight;
      }
      ctx.fillText(line.trim(), x, currentY);
      line = words[i] + ' ';
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line.trim()) {
    ctx.fillText(line.trim(), x, currentY);
    currentY += lineHeight;
  }
  return currentY;
}

export async function downloadKeepsakeCard(result: QuizResult): Promise<void> {
  const { demon, matchPercent } = result.primary;
  const width = 900;
  const height = 1260;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Warm vellum ground
  ctx.fillStyle = '#f6f1e7';
  ctx.fillRect(0, 0, width, height);

  // Double hairline border
  ctx.strokeStyle = '#c8baa4';
  ctx.lineWidth = 2;
  ctx.strokeRect(32, 32, width - 64, height - 64);
  ctx.strokeStyle = '#d9cfc0';
  ctx.lineWidth = 1;
  ctx.strokeRect(44, 44, width - 88, height - 88);

  // Top header line
  ctx.fillStyle = '#75685c';
  ctx.font = '500 18px "IBM Plex Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(
    `INFERNAL COMPENDIUM  ·  ${demon.plateNumber.toUpperCase()}  ·  ${matchPercent}% MATCH`,
    width / 2,
    88
  );

  // Portrait frame
  const imgX = 165;
  const imgY = 120;
  const imgW = 570;
  const imgH = 720;

  ctx.fillStyle = demon.palette.bg;
  ctx.fillRect(imgX, imgY, imgW, imgH);

  let drewImage = false;
  if (demon.imagePath) {
    try {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error('Failed image load'));
        img.src = demon.imagePath as string;
      });
      const scale = Math.max(imgW / img.width, imgH / img.height);
      const sw = imgW / scale;
      const sh = imgH / scale;
      const sx = (img.width - sw) / 2;
      const sy = (img.height - sh) / 2;
      ctx.drawImage(img, sx, sy, sw, sh, imgX, imgY, imgW, imgH);
      drewImage = true;
    } catch {
      drewImage = false;
    }
  }

  if (!drewImage) {
    // Rich illuminated gradient medallion fallback on canvas
    const grad = ctx.createRadialGradient(
      width / 2,
      imgY + imgH / 2,
      40,
      width / 2,
      imgY + imgH / 2,
      360
    );
    grad.addColorStop(0, demon.palette.accent);
    grad.addColorStop(0.55, demon.palette.bg);
    grad.addColorStop(1, demon.palette.bgSecondary);
    ctx.fillStyle = grad;
    ctx.fillRect(imgX, imgY, imgW, imgH);

    ctx.strokeStyle = demon.palette.gold;
    ctx.lineWidth = 3;
    ctx.strokeRect(imgX + 26, imgY + 26, imgW - 52, imgH - 52);

    ctx.beginPath();
    ctx.arc(width / 2, imgY + imgH / 2, 165, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = demon.palette.gold;
    ctx.font = '600 132px "Cormorant Garamond", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(demon.name.charAt(0), width / 2, imgY + imgH / 2 + 44);

    ctx.font = 'italic 28px "Cormorant Garamond", Georgia, serif';
    ctx.fillStyle = '#f6f1e7';
    ctx.fillText(demon.tradition, width / 2, imgY + imgH / 2 + 104);
  }

  ctx.strokeStyle = demon.palette.gold;
  ctx.lineWidth = 2;
  ctx.strokeRect(imgX, imgY, imgW, imgH);

  // Demon name
  ctx.fillStyle = '#1b1715';
  ctx.font = '600 72px "Cormorant Garamond", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(demon.name, width / 2, 916);

  // Epithet
  ctx.fillStyle = '#942b20';
  ctx.font = 'italic 30px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(demon.epithet, width / 2, 962);

  // Divider
  ctx.strokeStyle = '#c8baa4';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(220, 990);
  ctx.lineTo(width - 220, 990);
  ctx.stroke();

  // Quote
  ctx.fillStyle = '#4a4037';
  ctx.font = 'italic 27px "Cormorant Garamond", Georgia, serif';
  const afterQuoteY = wrapCanvasText(
    ctx,
    `“${demon.quote}”`,
    width / 2,
    1042,
    680,
    38,
    3
  );

  // Dark Triad compact footer metrics
  const metricY = Math.max(1148, afterQuoteY + 26);
  ctx.fillStyle = '#6f6256';
  ctx.font = '500 16px "IBM Plex Mono", monospace';
  ctx.fillText(
    `FLAIR ${result.darkTriad.narcissisticFlair}%   ·   GUILE ${result.darkTriad.strategicGuile}%   ·   PETTY PRECISION ${result.darkTriad.pettyPrecision}%`,
    width / 2,
    metricY
  );

  ctx.fillStyle = '#8b7d6f';
  ctx.font = '400 15px "IBM Plex Mono", monospace';
  ctx.fillText(demon.sourceText, width / 2, 1196);

  const link = document.createElement('a');
  link.download = `infernal-compendium-${demon.id}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}
