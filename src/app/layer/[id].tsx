import React from 'react';
import { Pressable, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useProgress } from '../../engine/progress.tsx';
import { conceptStatus, layerProgress } from '../../engine/selectors.ts';
import { conceptsInLayer, isFull, layerById } from '../../content/index.ts';
import { BackHeader, Bar, Body, Card, H1, Kicker, Mono, Muted, Screen, Soft } from '../../components/ui.tsx';
import { colors, fonts } from '../../theme/tokens.ts';

const word = { new: ['NOT STARTED', colors.muted], learning: ['LEARNING', colors.accent], mastered: ['MASTERED', colors.good], fading: ['FADING', colors.warn] } as const;

export default function LayerScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const layer = id ? layerById[String(id)] : undefined;
  const { state, now } = useProgress();
  const router = useRouter();
  if (!layer) {
    return (
      <Screen>
        <BackHeader crumb="atlas" />
        <H1>Layer not found</H1>
      </Screen>
    );
  }
  const p = layerProgress(state, layer.id, now);
  const items = conceptsInLayer(layer.id);
  return (
    <Screen>
      <BackHeader crumb={`atlas / layer ${layer.id.toLowerCase()}`} />
      <View style={{ gap: 6 }}>
        <Kicker>
          LAYER {layer.id} · {p.done}/{p.total} MASTERED
        </Kicker>
        <H1>{layer.title}</H1>
        <Soft>{layer.intro}</Soft>
        <Bar value={p.total ? p.done / p.total : 0} color={colors.good} />
      </View>
      <Card style={{ paddingVertical: 4, gap: 0 }}>
        {items.map((c, i) => {
          const st = conceptStatus(state, c.id, now);
          return (
            <Pressable
              key={c.id}
              accessibilityRole="button"
              onPress={() => router.push(`/concept/${c.id}`)}
              style={{ paddingVertical: 12, gap: 4, borderBottomWidth: i < items.length - 1 ? 1 : 0, borderBottomColor: colors.border }}
            >
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
                <Body style={{ fontFamily: fonts.sansSemi, flex: 1 }}>{c.title}</Body>
                <Mono style={{ fontSize: 10, color: word[st][1] }}>{word[st][0]}</Mono>
              </View>
              <Muted>{c.hook}</Muted>
              {isFull(c) ? <Mono style={{ fontSize: 11, color: colors.accent }}>full walkthrough</Mono> : null}
            </Pressable>
          );
        })}
      </Card>
    </Screen>
  );
}
