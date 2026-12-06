import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useProgress } from '../../engine/progress.tsx';
import { cases, comingSoon } from '../../content/cases.ts';
import { conceptById } from '../../content/index.ts';
import { Bar, Body, Card, H1, Kicker, Mono, Muted, Screen, Segmented, Soft } from '../../components/ui.tsx';
import { colors, fonts } from '../../theme/tokens.ts';

type Tab = 'entertainment' | 'classic' | 'own';

export default function Cases() {
  const [tab, setTab] = useState<Tab>('entertainment');
  const { state } = useProgress();
  const router = useRouter();
  const list = cases.filter((c) => c.collection === tab);
  const soon = comingSoon.filter((c) => c.collection === tab);

  return (
    <Screen grid>
      <View style={{ gap: 4, paddingTop: 12 }}>
        <Kicker>REAL STORIES · MANY CONCEPTS</Kicker>
        <H1>Case Files</H1>
        <Soft>Each case is a real question solved in short chapters. The concepts it uses link straight to the Atlas.</Soft>
      </View>
      <Segmented
        label="Case collections"
        value={tab}
        onChange={setTab}
        options={[
          { value: 'entertainment', label: 'Entertainment' },
          { value: 'classic', label: 'Classic' },
          { value: 'own', label: 'Your work' },
        ]}
      />
      {list.map((c) => {
        const done = Object.keys(state.cases[c.id]?.answers ?? {}).length;
        const total = c.chapters.length;
        const [word, color] = done >= total ? ['SOLVED', colors.good] : done > 0 ? ['IN PROGRESS', colors.accent] : ['NEW', colors.muted];
        return (
          <Pressable key={c.id} accessibilityRole="button" onPress={() => router.push(`/case/${c.id}`)}>
            <Card>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Mono style={{ fontSize: 11, color, letterSpacing: 1 }}>{word}</Mono>
                <Mono style={{ fontSize: 11, color: colors.muted }}>LAYER {c.layers}</Mono>
              </View>
              <Body style={{ fontSize: 16, fontFamily: fonts.sansSemi }}>{c.title}</Body>
              <Muted>{c.concepts.map((id) => conceptById[id]?.title).filter(Boolean).join(' · ')}</Muted>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <Bar value={done / total} color={color} />
                <Mono style={{ fontSize: 11, color: colors.muted }}>
                  {done}/{total}
                </Mono>
              </View>
            </Card>
          </Pressable>
        );
      })}
      {soon.map((c) => (
        <Card key={c.title} style={{ opacity: 0.6 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Mono style={{ fontSize: 11, color: colors.muted, letterSpacing: 1 }}>COMING SOON</Mono>
            <Mono style={{ fontSize: 11, color: colors.muted }}>LAYER {c.layers}</Mono>
          </View>
          <Body style={{ fontSize: 16, fontFamily: fonts.sansSemi }}>{c.title}</Body>
          <Muted>{c.concepts}</Muted>
        </Card>
      ))}
      {tab === 'own' ? (
        <Card style={{ borderStyle: 'dashed' }}>
          <Body style={{ fontFamily: fonts.sansSemi }}>Turn your own project into a case</Body>
          <Muted>
            Coming in a later version: describe a problem from work in a few lines, and the app maps it to concepts and builds chapters around it.
          </Muted>
        </Card>
      ) : null}
    </Screen>
  );
}
