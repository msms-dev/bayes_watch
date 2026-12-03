import React from 'react';
import { useProgress } from '../../../engine/progress.tsx';
import { Body } from '../../../components/ui.tsx';
import { playgrounds } from '../../../playgrounds/index.tsx';
import { NextButton, NotFound, StepScreen, useConceptParam } from '../../../components/conceptCommon.tsx';

export default function PlayWithIt() {
  const c = useConceptParam();
  const { completeStep } = useProgress();
  if (!c) return <NotFound />;
  const P = c.playground ? playgrounds[c.playground] : undefined;
  return (
    <StepScreen
      concept={c}
      step="play"
      title="Change the numbers, watch what happens"
      footer={<NextButton concept={c} step="play" onPress={() => completeStep(c.id, 'play')} />}
    >
      {P ? <P concept={c} /> : <Body>No playground for this concept yet.</Body>}
    </StepScreen>
  );
}
