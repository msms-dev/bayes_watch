import React from 'react';
import { Pressable, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useProgress } from '../../../engine/progress.tsx';
import { availableSteps, conceptStatus, conceptStrength, crumbFor, nextStepFor, stepMeta, stepNumber, stepOrder } from '../../../engine/selectors.ts';
import { conceptById, isFull, layerById, prereqsOf, unlocksOf } from '../../../content/index.ts';
import { BackHeader, Bar, Body, Button, Card, Chip, H1, Kicker, Label, Mono, Muted, Screen, Soft } from '../../../components/ui.tsx';
import { ConceptVisual } from '../../../components/visuals.tsx';
import { CheckIcon } from '../../../components/icons.tsx';
import { NotFound, stepHref, useConceptParam } from '../../../components/conceptCommon.tsx';
import { colors, fonts } from '../../../theme/tokens.ts';

export default function ConceptOverview() {
  const c = useConceptParam();
  const { state, now } = useProgress();
  const router = useRouter();
  if (!c) return <NotFound />;
  const steps = availableSteps(c);
  const done = state.concepts[c.id]?.steps ?? {};
  const next = nextStepFor(c, state, state.settings.startAt);
  const status = conceptStatus(state, c.id, now);
  const strength = conceptStrength(state, c.id, now);
  const layer = layerById[c.layer];
  const minutes = c.minutes ?? (isFull(c) ? 15 : 4);
  const statusWord = { new: 'NOT STARTED', learning: 'LEARNING', mastered: 'MASTERED', fading: 'FADING' }[status];
  const statusColor = { new: colors.muted, learning: colors.accent, mastered: colors.good, fading: colors.warn }[status];

  return (
    <Screen footer={<Button label={`${Object.keys(done).length ? 'Continue' : 'Start'}: ${stepMeta[next].name} →`} href={stepHref(c, next)} />}>
      <BackHeader crumb={crumbFor(c)} />
      <View style={{ gap: 6 }}>
        <Kicker>
          LAYER {c.layer} · {layer.title.toUpperCase()} · ABOUT {minutes} MIN
        </Kicker>
        <H1>{c.title}</H1>
        <Soft style={{ fontSize: 15 }}>{c.oneLiner ?? c.hook}</Soft>
      </View>
      <ConceptVisual id={c.visual} conceptId={c.id} playground={c.playground} hook={c.hook} />

      <Card style={{ paddingVertical: 4, gap: 0 }}>
        {stepOrder.filter((s) => s !== 'watch' || steps.includes('watch')).map((s, i, list) => {
          const has = steps.includes(s);
          const isDone = !!done[s];
          const isNext = s === next && !isDone;
          const optional = s === 'prove' && has;
          return (
            <Pressable
              key={s}
              accessibilityRole="button"
              disabled={!has}
              onPress={() => router.push(stepHref(c, s))}
              style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 48, borderBottomWidth: i < list.length - 1 ? 1 : 0, borderBottomColor: colors.border, opacity: has ? 1 : 0.45 }}
            >
              <View
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 8,
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: isDone ? colors.good : 'transparent',
                  borderWidth: isDone ? 0 : 2,
                  borderStyle: optional ? 'dashed' : 'solid',
                  borderColor: isNext ? colors.accent : colors.border,
                }}
              >
                {isDone ? <CheckIcon color={colors.onAccent} /> : <Mono style={{ fontSize: 12, color: isNext ? colors.accent : colors.muted }}>{stepNumber(c, s)}</Mono>}
              </View>
              <Body style={{ flex: 1, fontFamily: fonts.sansSemi }}>
                {stepMeta[s].name} <Muted>· {stepMeta[s].sub}</Muted>
              </Body>
              <Mono style={{ fontSize: 11, color: isDone ? colors.good : isNext ? colors.accent : colors.muted }}>
                {isDone ? 'DONE' : isNext ? 'NEXT' : !has ? 'SOON' : optional ? 'OPTIONAL' : ''}
              </Mono>
            </Pressable>
          );
        })}
      </Card>

      {status !== 'new' ? (
        <Card>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Label>memory</Label>
            <Mono style={{ fontSize: 11, color: statusColor }}>{statusWord}</Mono>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            <Bar value={strength} color={statusColor} />
            <Mono style={{ fontSize: 12, color: colors.muted }}>{Math.round(strength * 100)}%</Mono>
          </View>
        </Card>
      ) : null}

      <Card>
        <Label>in your work</Label>
        <Body style={{ fontSize: 14 }}>{c.inWork ?? c.why + '.'}</Body>
      </Card>

      {prereqsOf(c.id).length ? (
        <View style={{ gap: 8 }}>
          <Label>→ builds on</Label>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {prereqsOf(c.id).map((p) => (
              <Chip key={p} label={conceptById[p].title} onPress={() => router.push(`/concept/${p}`)} />
            ))}
          </View>
        </View>
      ) : null}
      {unlocksOf(c.id).length ? (
        <View style={{ gap: 8 }}>
          <Label>→ unlocks</Label>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {unlocksOf(c.id).slice(0, 8).map((p) => (
              <Chip key={p} label={conceptById[p].title} color={colors.inkSoft} onPress={() => router.push(`/concept/${p}`)} />
            ))}
          </View>
        </View>
      ) : null}
      {!isFull(c) ? (
        <Muted>
          The full walkthrough for this concept (Try it, Play with it, Prove it) is still being written. Unpack it and Lock it in work now, so you can start
          reviewing it in the Gym.
        </Muted>
      ) : null}
    </Screen>
  );
}
