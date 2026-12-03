import React, { useState } from 'react';
import { View } from 'react-native';
import type { Formula, FormulaToken } from '../engine/types.ts';
import { Card, Label, Segmented } from '../components/ui.tsx';
import { FormulaExplorer, FormulaLine } from '../components/learning.tsx';

/** The formula card with a Symbols / Numbers switch. `numbers` renders the live, substituted version. */
export function SymbolsOrNumbers({ formula, numbers, initial = 'numbers' }: { formula?: Formula; numbers: React.ReactNode; initial?: 'symbols' | 'numbers' }) {
  const [mode, setMode] = useState<'symbols' | 'numbers'>(formula ? initial : 'numbers');
  return (
    <Card>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Label>// formula</Label>
        {formula ? (
          <View style={{ width: 170 }}>
            <Segmented
              label="Formula view"
              value={mode}
              onChange={setMode}
              options={[
                { value: 'symbols', label: 'Symbols' },
                { value: 'numbers', label: 'Numbers' },
              ]}
            />
          </View>
        ) : null}
      </View>
      {mode === 'symbols' && formula ? <FormulaExplorer formula={formula} /> : numbers}
    </Card>
  );
}

export const tok = (text: string, role: FormulaToken['role'] = 'plain', sub = false): FormulaToken => ({ text, role, sub });

export function NumLine({ tokens, size = 17 }: { tokens: FormulaToken[]; size?: number }) {
  return <FormulaLine tokens={tokens} size={size} />;
}
