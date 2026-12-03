import type { Formula, TryIt } from '../../engine/types.ts';
import type { FormulaRole } from '../../theme/tokens.ts';

type Tok = [text: string, role: FormulaRole | 'plain', part?: string];
type Part = [key: string, label: string, role: FormulaRole, explain: string];

export const F = (tokens: Tok[], parts: Part[]): Formula => ({
  tokens: tokens.map(([text, role, part]) => ({ text, role, ...(part ? { part } : {}) })) as Formula['tokens'],
  parts: parts.map(([key, label, role, explain]) => ({ key, label, role, explain })),
});

export const T = (
  setup: [string, string, FormulaRole?][],
  worked: [string[], string],
  prompt: string,
  fields: [string, number, number?, FormulaRole?][],
  hints: string[],
  solution: string,
  success: string,
): TryIt => ({
  setup: setup.map(([label, value, role]) => ({ label, value, ...(role ? { role } : {}) })),
  worked: { title: 'Worked example', steps: worked[0], result: worked[1] },
  yourTurn: {
    prompt,
    fields: fields.map(([label, answer, tolerance, role]) => ({ label, answer, ...(tolerance !== undefined ? { tolerance } : {}), ...(role ? { role } : {}) })),
    hints,
    solution,
    success,
  },
});
