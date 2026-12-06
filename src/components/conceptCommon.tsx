import React from 'react';
import { View } from 'react-native';
import { useLocalSearchParams, type Href } from 'expo-router';
import type { Concept, StepId } from '../engine/types.ts';
import { conceptById } from '../content/index.ts';
import { availableSteps, crumbFor, stepMeta, stepNumber } from '../engine/selectors.ts';
import { StepTip } from './guide.tsx';
import { useProgress } from '../engine/progress.tsx';
import { BackHeader, Body, Button, H1, Kicker, Screen, Soft } from './ui.tsx';

export function useConceptParam(): Concept | undefined {
  const { id } = useLocalSearchParams<{ id: string }>();
  return id ? conceptById[String(id)] : undefined;
}

export function NotFound() {
  return (
    <Screen>
      <BackHeader crumb="Atlas" />
      <H1>Concept not found</H1>
      <Body>This concept isn't in the syllabus. Head back to the Atlas.</Body>
    </Screen>
  );
}

export function stepHref(c: Concept, step: StepId | 'overview'): Href {
  return step === 'overview' ? (`/concept/${c.id}` as Href) : (`/concept/${c.id}/${step}` as Href);
}

/** Where the "next" button on a step screen goes. */
export function nextAfter(c: Concept, step: StepId, includeProve = false): { href: Href; label: string } {
  const steps: StepId[] = availableSteps(c).filter((s) => includeProve || s !== 'prove' || s === step);
  const i = steps.indexOf(step);
  const next = steps[i + 1];
  if (!next) return { href: stepHref(c, 'overview'), label: 'Back to overview' };
  return { href: stepHref(c, next), label: `Next: ${stepMeta[next].name} →` };
}

export function StepScreen({
  concept,
  step,
  title,
  intro,
  children,
  footer,
}: {
  concept: Concept;
  step: StepId;
  title: string;
  intro?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const meta = stepMeta[step];
  return (
    <Screen footer={footer}>
      <BackHeader crumb={crumbFor(concept)} />
      <View style={{ gap: 6 }}>
        <Kicker>
          STEP {stepNumber(concept, step)} · {meta.name.toUpperCase()}
        </Kicker>
        <H1>{title}</H1>
        {intro ? <Soft>{intro}</Soft> : null}
      </View>
      <StepTip step={step} />
      {children}
    </Screen>
  );
}

export function NextButton({ concept, step, onPress }: { concept: Concept; step: StepId; onPress?: () => void }) {
  const { state } = useProgress();
  const n = nextAfter(concept, step, state.settings.proveDefault);
  return <Button label={n.label} href={n.href} onPress={onPress} />;
}
