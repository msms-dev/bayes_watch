import type React from 'react';
import type { Concept } from '../engine/types.ts';
import GradientDescent from './GradientDescent.tsx';
import { Area, Compound, Distance, LogScale, StraightLine, Tangent } from './foundations.tsx';

export type Playground = React.ComponentType<{ concept: Concept }>;

export const playgrounds: Record<string, Playground> = {
  'gradient-descent': GradientDescent,
  'straight-line': StraightLine,
  tangent: Tangent,
  area: Area,
  compound: Compound,
  'log-scale': LogScale,
  distance: Distance,
};
