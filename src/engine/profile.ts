// The learner's profile: where they want to get to, what they already know, and what they're into.
// Pure data. The path it produces is worked out in path.ts.

export type GoalId = 'ai' | 'analyst' | 'scientist' | 'ml' | 'decisions' | 'curious';
export type AreaId = 'maths' | 'stats' | 'core' | 'models' | 'ai' | 'engineering';
export type AreaLevel = 'new' | 'some' | 'confident';
export type InterestId = 'entertainment' | 'sport' | 'finance' | 'health' | 'shopping' | 'tech' | 'gaming' | 'everything';

export interface Profile {
  goal: GoalId;
  /** 'basics' = start from the very beginning, otherwise a self-rating per area. */
  level: 'basics' | Partial<Record<AreaId, AreaLevel>>;
  interests: InterestId[];
  /** The overall starting point picked on the goal page, if any. */
  start?: StartLevel;
  at: number;
}

export const goals: { id: GoalId; title: string; sub: string; layers: string[]; extra?: string[] }[] = [
  { id: 'curious', title: 'The full journey', sub: 'Everything, from the basics to AI agents', layers: [] },
  { id: 'scientist', title: 'Data scientist', sub: 'Statistics, models and sound judgement', layers: ['1', '2A', '2B', '2C', '3', '5', '6', '7', '8', '10A', '10B', '11'], extra: ['sql'] },
  { id: 'ml', title: 'ML specialist', sub: 'Build, train and ship models, up to deep learning', layers: ['4A', '4B', '5', '6', '7', '8', '9', '12'] },
  { id: 'ai', title: 'Understand AI and LLMs', sub: 'How models like ChatGPT and agents actually work', layers: ['9', '13'] },
  { id: 'analyst', title: 'Data analyst', sub: 'Summarise data, test ideas, tell the story', layers: ['1', '2A', '3', '10B', '11'], extra: ['sql', 'data-modelling', 'visualising-data'] },
  { id: 'decisions', title: 'Make better decisions with data', sub: 'Read numbers and studies without being fooled', layers: ['1', '2A', '2B', '3', '10A', '11'] },
];

/** Where you're starting from overall. Picking one fills in the area ratings, which you can then fine-tune. */
export type StartLevel = 'none' | 'beginner' | 'intermediate' | 'expert';

export const startLevels: { id: StartLevel; title: string; level: Profile['level'] }[] = [
  { id: 'none', title: 'No experience', level: 'basics' },
  { id: 'beginner', title: 'Beginner', level: { maths: 'some', stats: 'some' } },
  { id: 'intermediate', title: 'Intermediate', level: { maths: 'confident', stats: 'confident', core: 'some', models: 'some' } },
  { id: 'expert', title: 'Expert', level: { maths: 'confident', stats: 'confident', core: 'confident', models: 'confident', ai: 'some', engineering: 'some' } },
];

export const areas: { id: AreaId; title: string; sub: string; layers: string[] }[] = [
  { id: 'maths', title: 'Maths', sub: 'functions, algebra, calculus', layers: ['0', '4A', '4B'] },
  { id: 'stats', title: 'Statistics and probability', sub: 'averages, chance, tests', layers: ['1', '2A', '2B', '2C', '2D', '3'] },
  { id: 'core', title: 'Core ML', sub: 'training, overfitting, evaluation', layers: ['5', '7', '11'] },
  { id: 'models', title: 'Models', sub: 'regression, trees, clustering, forecasting', layers: ['6', '8', '10A', '10B', '10C'] },
  { id: 'ai', title: 'Deep learning and AI', sub: 'neural networks, LLMs, agents', layers: ['9', '13'] },
  { id: 'engineering', title: 'Data engineering', sub: 'SQL, pipelines, deployment', layers: ['12'] },
];

export const interests: { id: InterestId; title: string }[] = [
  { id: 'entertainment', title: 'Entertainment and media' },
  { id: 'sport', title: 'Sport' },
  { id: 'finance', title: 'Finance' },
  { id: 'health', title: 'Health' },
  { id: 'shopping', title: 'Shopping and retail' },
  { id: 'tech', title: 'Tech and apps' },
  { id: 'gaming', title: 'Gaming' },
  { id: 'everything', title: 'A bit of everything' },
];

export const goalById = Object.fromEntries(goals.map((g) => [g.id, g])) as Record<GoalId, (typeof goals)[number]>;

/** The area a section belongs to. */
export const areaOfLayer: Record<string, AreaId> = Object.fromEntries(areas.flatMap((a) => a.layers.map((l) => [l, a.id])));

export function levelFor(p: Profile | undefined, area: AreaId): AreaLevel {
  if (!p || p.level === 'basics') return 'new';
  return p.level[area] ?? 'new';
}
