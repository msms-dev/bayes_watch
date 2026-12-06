// Concept videos, hosted on Cloudflare R2. Add a line here when a new video is uploaded.
// Files live at <VIDEO_BASE>/videos/<concept-id>.mp4 (made with video/engine, see docs/video-style.md).
export const VIDEO_BASE = 'https://pub-97225c000b3a4046870d262e5a0b2453.r2.dev';

/** Concept id → video length in seconds. */
export const videoSeconds: Record<string, number> = {
  'ab-testing': 69,
  'base-rate-fallacy': 78,
  'clt': 70,
  'correlation': 75,
  'data-leakage': 66,
  'decision-trees': 92,
  'embeddings': 75,
  'gradient-boosting': 73,
  'gradient-descent': 101,
  'hypothesis-tests': 75,
  'k-means': 67,
  'knn': 72,
  'linear-regression': 82,
  'llms': 80,
  'logistic-regression': 78,
  'mlp': 90,
  'overfitting': 78,
  'precision-recall': 69,
  'rag': 68,
  'regression-to-mean': 76,
  'roc-auc': 72,
  'simpsons-paradox': 75,
  'transformers': 65,
  'functions': 70,
  'straight-lines': 57,
  'slope': 55,
  'area-under-curve': 66,
  'exponentials': 59,
  'logarithms': 57,
  'sigma': 56,
  'counting-sets': 56,
  'distance': 50,
  'data-types': 47,
  'mean-median-mode': 53,
  'spread': 52,
  'percentiles': 47,
  'distribution-shape': 52,
  'z-scores': 55,
  'visualising-data': 49,
  'sample-spaces': 60,
  'probability-rules': 59,
  'combinatorics': 49,
  'birthday-problem': 62,
  'conditional-probability': 54,
  'independence': 48,
  'total-probability': 56,
  'joint-marginal': 55,
  'bayes-theorem': 60,
};

export const hasVideo = (id: string) => id in videoSeconds;
/** Bump when videos are re-rendered under the same names, so phones fetch the new copies instead of a cached old one. */
export const VIDEO_VERSION = 2;
export const videoUrl = (id: string) => `${VIDEO_BASE}/videos/${id}.mp4?v=${VIDEO_VERSION}`;
