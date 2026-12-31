export type TraitKey =
  | 'grandiosity'
  | 'machiavellianism'
  | 'spite'
  | 'indolence'
  | 'pedantry'
  | 'appetite';

export type TraitVector = Record<TraitKey, number>;

export type DemonTradition =
  | 'Biblical'
  | 'Apocryphal'
  | 'Medieval Lore'
  | 'Grimoire'
  | 'Pop Culture';

export type MedallionKind =
  | 'titivillus'
  | 'asmodeus'
  | 'belphegor'
  | 'beelzebub'
  | 'lilith'
  | 'mammon'
  | 'buer'
  | 'paimon'
  | 'belial'
  | 'leviathan'
  | 'astaroth'
  | 'azazel'
  | 'mephistopheles'
  | 'bifrons'
  | 'stolas'
  | 'abaddon'
  | 'lucifer'
  | 'crowley'
  | 'mazikeen'
  | 'pazuzu'
  | 'baphomet'
  | 'chernabog'
  | 'krampus'
  | 'samael'
  | 'alastor'
  | 'mara';

export interface DarkTriadRead {
  charmStrategy: string;
  pettySuperpower: string;
  selfSabotage: string;
}

export interface DemonProfile {
  id: MedallionKind;
  plateNumber: string;
  folioRef: string;
  name: string;
  epithet: string;
  tradition: DemonTradition;
  sourceText: string;
  summary: string;
  psychologyEssay: string;
  canonQuirk: string;
  modernHabitat: string;
  tellTaleSign: string;
  darkTriadRead: DarkTriadRead;
  bestAllyId: MedallionKind;
  archRivalId: MedallionKind;
  shareLine: string;
  quote: string;
  imagePath?: string;
  palette: {
    bg: string;
    bgSecondary: string;
    accent: string;
    gold: string;
    inkOnBg: string;
  };
  traits: TraitVector;
}

export interface QuizOption {
  id: string;
  label: string;
  traits: Partial<TraitVector>;
  affinities?: Partial<Record<MedallionKind, number>>;
}

export interface QuizQuestion {
  id: string;
  kicker: string;
  prompt: string;
  footnote: string;
  options: [QuizOption, QuizOption, QuizOption, QuizOption];
}

export interface RankedMatch {
  demon: DemonProfile;
  matchPercent: number;
  score: number;
}

export interface QuizResult {
  primary: RankedMatch;
  runnerUp: RankedMatch;
  third: RankedMatch;
  nemesis: DemonProfile;
  userTraits: TraitVector;
  darkTriad: {
    narcissisticFlair: number;
    strategicGuile: number;
    pettyPrecision: number;
  };
  archetypeSummary: string;
  completedAt: string;
}

export interface SavedSummoning {
  id: string;
  demonId: MedallionKind;
  runnerUpId: MedallionKind;
  matchPercent: number;
  userTraits: TraitVector;
  completedAt: string;
}

export type AppView = 'landing' | 'quiz' | 'result' | 'compendium' | 'history';
