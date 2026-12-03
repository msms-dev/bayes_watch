import React from 'react';
import { useProgress } from '../../../engine/progress.tsx';
import { Body } from '../../../components/ui.tsx';
import { TryItBlock } from '../../../components/learning.tsx';
import { NextButton, NotFound, StepScreen, useConceptParam } from '../../../components/conceptCommon.tsx';

export default function TryIt() {
  const c = useConceptParam();
  const { completeStep } = useProgress();
  if (!c) return <NotFound />;
  return (
    <StepScreen
      concept={c}
      step="try"
      title="Try it yourself"
      intro="Small numbers, simple maths. Watch one worked example, then do the next one."
      footer={<NextButton concept={c} step="try" onPress={() => completeStep(c.id, 'try')} />}
    >
      {c.tryIt ? <TryItBlock tryIt={c.tryIt} onSolved={() => completeStep(c.id, 'try')} /> : <Body>No worked example for this concept yet.</Body>}
    </StepScreen>
  );
}
