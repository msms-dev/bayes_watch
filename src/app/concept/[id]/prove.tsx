import React from 'react';
import { View } from 'react-native';
import { useProgress } from '../../../engine/progress.tsx';
import { Body, Button, Card, H2, Inset, Mono } from '../../../components/ui.tsx';
import { NotFound, StepScreen, stepHref, useConceptParam } from '../../../components/conceptCommon.tsx';
import { colors } from '../../../theme/tokens.ts';

export default function ProveIt() {
  const c = useConceptParam();
  const { completeStep } = useProgress();
  if (!c) return <NotFound />;
  return (
    <StepScreen
      concept={c}
      step="prove"
      title="The full maths"
      intro="Optional depth: where the formula comes from and when it breaks."
      footer={<Button label="Back to overview" href={stepHref(c, 'overview')} onPress={() => completeStep(c.id, 'prove')} />}
    >
      {(c.prove ?? []).map((sec, i) => (
        <Card key={i}>
          <H2>{sec.heading}</H2>
          <View style={{ gap: 8 }}>
            {sec.body.map((p, j) =>
              p.startsWith('$ ') ? (
                <Inset key={j}>
                  <Mono style={{ color: colors.ink, textAlign: 'center' }}>{p.slice(2)}</Mono>
                </Inset>
              ) : (
                <Body key={j} style={{ fontSize: 14 }}>
                  {p}
                </Body>
              ),
            )}
          </View>
        </Card>
      ))}
    </StepScreen>
  );
}
