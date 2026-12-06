import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useProgress } from '../../engine/progress.tsx';
import { cases, comingSoon } from '../../content/cases.ts';
import { casesForYou, topicOf, topicOrder, topicTitle } from '../../content/caseOrder.ts';
import type { CaseFile } from '../../engine/types.ts';
import { conceptById } from '../../content/index.ts';
import { Bar, Body, Card, H1, Kicker, Mono, Muted, Screen, Segmented, Soft } from '../../components/ui.tsx';
import { colors, fonts } from '../../theme/tokens.ts';

type Tab = 'foryou' | 'all' | 'own';

export default function Cases() {
  const [tab, setTab] = useState<Tab>('foryou');
  const { state } = useProgress();
  const router = useRouter();
  const soon = tab === 'all' ? comingSoon : [];
  // "All" is grouped by topic; "For you" puts your interests first.
  const sections: { title?: string; list: CaseFile[] }[] =
    tab === 'foryou' ? [{ list: casesForYou(state) }] : tab === 'all' ? topicOrder.map((tp) => ({ title: topicTitle[tp], list: cases.filter((c) => topicOf(c) === tp) })).filter((s) => s.list.length) : [];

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
          { value: 'foryou', label: 'For you' },
          { value: 'all', label: 'All' },
          { value: 'own', label: 'Your work' },
        ]}
      />
      {tab === 'foryou' && !state.profile ? <Muted>Build your path from Home or Me, and the cases about what you’re into will come first.</Muted> : null}
      {sections.map((s, si) => (
        <View key={s.title ?? si} style={{ gap: 12 }}>
          {s.title ? <Mono style={{ fontSize: 12, color: colors.accent, letterSpacing: 1, marginTop: si ? 8 : 0 }}>{s.title.toUpperCase()}</Mono> : null}
          {s.list.map((c) => {
        const done = Object.keys(state.cases[c.id]?.answers ?? {}).length;
        const total = c.chapters.length;
        const [word, color] = done >= total ? ['SOLVED', colors.good] : done > 0 ? ['IN PROGRESS', colors.accent] : ['NEW', colors.muted];
        return (
          <Pressable key={c.id} accessibilityRole="button" onPress={() => router.push(`/case/${c.id}`)}>
            <Card>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Mono style={{ fontSize: 11, color, letterSpacing: 1 }}>{word}</Mono>
                <Mono style={{ fontSize: 11, color: colors.muted }}>{topicTitle[topicOf(c)].toUpperCase()}</Mono>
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
        </View>
      ))}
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
