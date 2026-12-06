import type { FormulaRole } from '../theme/tokens.ts';

export type StepId = 'watch' | 'see' | 'try' | 'play' | 'prove' | 'lock';

export interface Layer {
  id: string; // '0', '1', '2A', '10B' …
  number: number; // 0–13, used for ordering and bands
  title: string;
  band: BandId;
  intro: string;
}

export type BandId = 'foundations' | 'statistics' | 'core' | 'models' | 'applied' | 'building';

export interface FormulaToken {
  text: string;
  role: FormulaRole;
  /** Key of the part this token belongs to (for tap-to-explain). */
  part?: string;
  sub?: boolean;
}

export interface FormulaPart {
  key: string;
  label: string; // e.g. "η · step size"
  role: FormulaRole;
  explain: string;
}

export interface Formula {
  tokens: FormulaToken[];
  parts: FormulaPart[];
}

export interface McqCard {
  kind: 'mcq';
  label?: string; // e.g. "SPOT THE BUG"
  q: string;
  options: string[];
  answer: number;
  why: string;
}

export type Card = McqCard;

export interface TryField {
  label: string;
  /** For a number field, the number. For a choice field, the index of the right choice. */
  answer: number;
  /** Turns the field into a pick-one question (for judgement calls that aren't a number). */
  choices?: string[];
  tolerance?: number;
  role?: FormulaRole;
}

export interface TryIt {
  setup: { label: string; value: string; role?: FormulaRole }[];
  note?: string;
  worked: { title: string; steps: string[]; result: string };
  yourTurn: {
    prompt: string;
    fields: TryField[];
    hints: string[]; // one per field, shown when that field is wrong
    solution: string;
    success: string;
  };
}

export interface ProveSection {
  heading: string;
  body: string[]; // paragraphs; lines starting with "$ " are shown as mono maths
}

export interface ExplainBack {
  prompt: string;
  model: string;
  check: string;
}

/** "Overview & mechanics": how it works (leading into the formula) plus an expandable "More detail". */
export interface ConceptDetail {
  /** How it works, in 1–3 sentences. If the concept has a formula, this names it and ends by pointing to it. */
  mechanics: string;
  /** What it is for: the question it answers. */
  purpose: string;
  steps?: string[];
  choices?: string[];
  tradeoffs?: string[];
  evaluate?: string[];
  assumptions?: string[];
  practice?: string[];
}

export interface Concept {
  id: string;
  layer: string; // Layer.id
  title: string;
  hook: string; // picture / real-life hook
  why: string; // why it matters in your work
  // Full concept page fields (optional: light concepts have only the above).
  oneLiner?: string;
  plain?: string[];
  useWhen?: string[];
  watchOut?: string[];
  notWhen?: string[];
  inWork?: string;
  prereqs?: string[]; // concept ids
  formula?: Formula;
  playground?: string; // playground id
  visual?: string; // visual id for Unpack it
  tryIt?: TryIt;
  prove?: ProveSection[];
  detail?: ConceptDetail;
  cards?: Card[];
  explain?: ExplainBack;
  code?: { python?: string; sql?: string };
  minutes?: number;
  aliases?: string[]; // tools or terms that should find this concept in search
}

export interface CaseChoice {
  text: string;
  correct: boolean;
  feedback: string;
}

export interface CaseChapter {
  title: string;
  situation: string[];
  visual?: string;
  question: string;
  choices: CaseChoice[];
  takeaway: string;
  concepts: string[]; // concept ids
}

export interface CaseFile {
  id: string;
  collection: 'entertainment' | 'classic';
  /** The interest it's about, for ordering "For you". Defaults from the collection: entertainment, or general. */
  topic?: 'entertainment' | 'sport' | 'finance' | 'health' | 'shopping' | 'tech' | 'gaming' | 'general';
  title: string;
  summary: string;
  layers: string;
  concepts: string[];
  chapters: CaseChapter[];
}
