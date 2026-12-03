import type React from 'react';
import type { Concept } from '../engine/types.ts';
import GradientDescent from './GradientDescent.tsx';

export type Playground = React.ComponentType<{ concept: Concept }>;

export const playgrounds: Record<string, Playground> = {
  'gradient-descent': GradientDescent,
};
