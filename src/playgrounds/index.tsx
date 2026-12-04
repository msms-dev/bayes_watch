import type React from 'react';
import type { Concept } from '../engine/types.ts';
import GradientDescent from './GradientDescent.tsx';
import { Correlation, MeanMedian, Skew, Spread, ZScore } from './describing.tsx';
import { BayesGrid, BetaBinomial, Binomial, Birthday, CentralLimit, LawLargeNumbers, Normal, Poisson } from './probability.tsx';
import { AbTest, CiCoverage, MultipleTesting } from './inference.tsx';
import { KMeans, Overfit, Threshold } from './models.tsx';
import { DotProduct, MatrixTransform } from './linalg.tsx';
import { DiffInDiff, Logistic, Regression, Seasonality } from './applied.tsx';
import { Area, Compound, Distance, LogScale, StraightLine, Tangent } from './foundations.tsx';
import { Lab } from './Lab.tsx';
import { labs } from './labs/index.ts';

export type Playground = React.ComponentType<{ concept: Concept }>;

export const playgrounds: Record<string, Playground> = {
  'gradient-descent': GradientDescent,
  'straight-line': StraightLine,
  tangent: Tangent,
  area: Area,
  compound: Compound,
  'log-scale': LogScale,
  distance: Distance,
  'mean-median': MeanMedian,
  spread: Spread,
  skew: Skew,
  'z-score': ZScore,
  correlation: Correlation,
  'bayes-grid': BayesGrid,
  'beta-binomial': BetaBinomial,
  binomial: Binomial,
  poisson: Poisson,
  normal: Normal,
  lln: LawLargeNumbers,
  clt: CentralLimit,
  birthday: Birthday,
  'ci-coverage': CiCoverage,
  'ab-test': AbTest,
  'multiple-testing': MultipleTesting,
  overfit: Overfit,
  threshold: Threshold,
  kmeans: KMeans,
  'dot-product': DotProduct,
  matrix: MatrixTransform,
  regression: Regression,
  logistic: Logistic,
  did: DiffInDiff,
  seasonality: Seasonality,
};

// Every lab spec becomes a playground called "lab:<concept id>".
for (const [id, spec] of Object.entries(labs)) {
  const LabPlayground = ({ concept }: { concept: Concept }) => <Lab concept={concept} spec={spec} />;
  LabPlayground.displayName = `Lab(${id})`;
  playgrounds[`lab:${id}`] = LabPlayground;
}
