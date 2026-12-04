import type { FormulaRole } from '../../theme/tokens.ts';

// A "lab" is a small interactive formula: sliders for the inputs, live outputs,
// a curve showing how one output changes with one input, and a plain-English read-out.
// Specs are pure TypeScript (no React), so content code can list which concepts have one.

export type Role = FormulaRole | 'plain';
export type Vals = Record<string, number>;

export interface LabParam {
  k: string;
  label: string;
  min: number;
  max: number;
  step: number;
  init: number;
  role?: Role;
  /** How to show the value next to the slider. */
  show?: (v: number) => string;
}

export interface LabOutput {
  label: string;
  value: number;
  dp?: number;
  role?: Role;
  suffix?: string;
}

export interface LabSeries {
  label: string;
  role?: Role;
  dashed?: boolean;
  /** y as a function of the x-axis value, with the other inputs as currently set. */
  y: (x: number, v: Vals) => number;
}

export interface LabSpec {
  title: string;
  params: LabParam[];
  /** The formula with today's numbers substituted, as [text, role] pieces. */
  numbers: (v: Vals) => [string, Role?][];
  outputs: (v: Vals) => LabOutput[];
  chart: {
    /** Which input runs along the x-axis. */
    x: string;
    xLabel: string;
    yLabel: string;
    series: LabSeries[];
    yMin?: number;
    yMax?: number;
    /** Optional horizontal reference line. */
    ref?: { y: number | ((v: Vals) => number); label: string };
  };
  insight: (v: Vals) => string;
  presets?: { label: string; values: Vals }[];
}
