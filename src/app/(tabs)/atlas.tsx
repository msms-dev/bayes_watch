import React, { useMemo, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { pathFor } from '../../engine/path.ts';
import { useProgress } from '../../engine/progress.tsx';
import { conceptStatus, conceptStrength, layerProgress, upNext } from '../../engine/selectors.ts';
import { bands, conceptById, concepts, isFull, layers, prereqsOf, totalConcepts, unlocksOf } from '../../content/index.ts';
import type { ConceptStatus } from '../../engine/state.ts';
import { Bar, Body, Button, Card, H1, Kicker, Label, Mono, Muted, Screen, Segmented, GridPaper } from '../../components/ui.tsx';
import { colors, fonts, radius } from '../../theme/tokens.ts';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AtlasMap } from '../../components/AtlasMap.tsx';

/** If the map ever fails to draw, fall back to the list instead of a blank screen. */
class MapGuard extends React.Component<{ onFail: () => void; children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

type Filter = 'all' | 'path' | 'next' | 'fading' | 'learning';

const look: Record<ConceptStatus, { border: string; bg: string; text: string; word: string; dashed?: boolean; width: number }> = {
  mastered: { border: colors.good, bg: colors.masteredFill, text: colors.ink, word: 'MASTERED', width: 1 },
  learning: { border: colors.accent, bg: colors.learningFill, text: colors.ink, word: 'LEARNING', width: 2 },
  fading: { border: colors.warn, bg: colors.bg, text: colors.warn, word: 'FADING', dashed: true, width: 1 },
  new: { border: colors.border, bg: colors.bg, text: colors.muted, word: 'NOT STARTED', width: 1 },
};

export default function Atlas() {
  const { state, now } = useProgress();
  const router = useRouter();
  const [filter, setFilter] = useState<Filter>('all');
  const [sel, setSel] = useState<string | null>(null);
  const [mode, setMode] = useState<'map' | 'list'>('map');
  const nextIds = useMemo(() => new Set(upNext(state, now, 12, false).map((c) => c.id)), [state, now]);
  // Your path lights up and the rest fades back. Nothing is hidden from the map.
  const pathIds = useMemo(() => new Set(pathFor(state.profile).map((c) => c.id)), [state.profile]);
  const statusMap = useMemo(() => Object.fromEntries(concepts.map((c) => [c.id, conceptStatus(state, c.id, now)])), [state, now]);
  const show = (id: string) =>
    filter === 'all' || (filter === 'path' && pathIds.has(id)) || (filter === 'next' && nextIds.has(id)) || (filter === 'fading' && statusMap[id] === 'fading') || (filter === 'learning' && statusMap[id] === 'learning');
  const selected = sel ? conceptById[sel] : undefined;
  const selStatus = selected ? statusMap[selected.id] : 'new';

  const panel = selected ? (
    <View style={{ gap: 8 }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }}>
        <Body style={{ fontFamily: fonts.sansSemi, fontSize: 17, flex: 1 }} numberOfLines={1}>
          {selected.title}
        </Body>
        <Mono style={{ fontSize: 11, color: look[selStatus].border === colors.border ? colors.muted : look[selStatus].border }}>{look[selStatus].word}</Mono>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Bar value={conceptStrength(state, selected.id, now)} color={look[selStatus].border} />
        <Mono style={{ fontSize: 12, color: colors.muted }}>{Math.round(conceptStrength(state, selected.id, now) * 100)}% strength</Mono>
      </View>
      <Muted numberOfLines={2}>
        builds on {prereqsOf(selected.id).map((p) => conceptById[p].title).join(', ') || 'nothing yet'} · unlocks{' '}
        {unlocksOf(selected.id).map((p) => conceptById[p].title).slice(0, 4).join(', ') || 'nothing yet'}
      </Muted>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Button label="Open concept" onPress={() => router.push(`/concept/${selected.id}`)} style={{ flex: 1, minHeight: 44, borderRadius: radius.sm }} />
        <Button label="Close" kind="secondary" onPress={() => setSel(null)} style={{ flex: 1 }} />
      </View>
    </View>
  ) : undefined;

  const header = (
    <>
      <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12, paddingTop: 12 }}>
        <View style={{ gap: 2 }}>
          <Kicker>
            {layers.length} SECTIONS · {totalConcepts} CONCEPTS
          </Kicker>
          <H1>Atlas</H1>
        </View>
        <View style={{ width: 150 }}>
          <Segmented
            label="Atlas view"
            value={mode}
            onChange={(m) => {
              setMode(m);
              setSel(null);
            }}
            options={[
              { value: 'map', label: 'Map' },
              { value: 'list', label: 'List' },
            ]}
          />
        </View>
      </View>
      <Segmented
        label="Filter concepts"
        value={filter}
        onChange={setFilter}
        options={[
          { value: 'all', label: 'All' },
          ...(state.profile ? [{ value: 'path' as Filter, label: 'My path' }] : []),
          { value: 'next', label: 'Up next' },
          { value: 'learning', label: 'Learning' },
          { value: 'fading', label: 'Fading' },
        ]}
      />
    </>
  );

  if (mode === 'map') {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }} edges={['top', 'left', 'right']}>
        <GridPaper />
        <View style={{ flex: 1, paddingHorizontal: 16, gap: 10, paddingBottom: 8 }}>
          {header}
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
            {(['mastered', 'learning', 'fading', 'new'] as ConceptStatus[]).map((st) => (
              <Mono key={st} style={{ fontSize: 11, color: colors.muted }}>
                <Text style={{ color: st === 'new' ? colors.muted : look[st].border }}>● </Text>
                {look[st].word.toLowerCase()}
              </Mono>
            ))}
            {sel ? (
              <Mono style={{ fontSize: 11, color: colors.muted }}>
                <Text style={{ color: colors.hyper }}>— </Text>builds on <Text style={{ color: colors.gradient }}> — </Text>unlocks
              </Mono>
            ) : null}
          </View>
          <MapGuard onFail={() => setMode('list')}>
          <AtlasMap
            statusOf={(id) => statusMap[id]}
            progressOf={(lid) => {
              const p = layerProgress(state, lid, now);
              return p.total ? p.done / p.total : 0;
            }}
            visible={show}
            selected={sel}
            onSelect={setSel}
          />
          </MapGuard>
        </View>
        {panel ? <View style={{ padding: 16, borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: colors.bg }}>{panel}</View> : null}
      </SafeAreaView>
    );
  }

  return (
    <Screen grid footer={panel}>
      {header}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
        {(['mastered', 'learning', 'fading', 'new'] as ConceptStatus[]).map((st) => (
          <Mono key={st} style={{ fontSize: 11, color: colors.muted }}>
            <Text style={{ color: st === 'new' ? colors.muted : look[st].border }}>{st === 'fading' || st === 'new' ? '□ ' : '■ '}</Text>
            {look[st].word.toLowerCase()}
          </Mono>
        ))}
        <Mono style={{ fontSize: 11, color: colors.muted }}>· bold = full walkthrough</Mono>
      </View>
      {bands.map((b) => (
        <View key={b.id} style={{ gap: 10 }}>
          <Label>
            {b.title} · {b.sub}
          </Label>
          {layers
            .filter((l) => l.band === b.id)
            .map((l) => {
              const p = layerProgress(state, l.id, now);
              const items = concepts.filter((c) => c.layer === l.id);
              return (
                <Card key={l.id} style={{ backgroundColor: colors.surface }}>
                  <Pressable accessibilityRole="button" onPress={() => router.push(`/layer/${l.id}`)} style={{ gap: 6 }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
                      <Body style={{ fontFamily: fonts.sansSemi, flex: 1 }}>
                        {l.id} · {l.title}
                      </Body>
                      <Mono style={{ fontSize: 12, color: colors.muted }}>
                        {p.done}/{p.total}
                      </Mono>
                    </View>
                    <Bar value={p.total ? p.done / p.total : 0} color={colors.good} />
                  </Pressable>
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
                    {items.map((c) => {
                      const st = statusMap[c.id];
                      const L = look[st];
                      const on = sel === c.id;
                      return (
                        <Pressable
                          key={c.id}
                          accessibilityRole="button"
                          accessibilityLabel={`${c.title}, ${L.word.toLowerCase()}`}
                          onPress={() => setSel(c.id)}
                          style={{
                            paddingHorizontal: 8,
                            paddingVertical: 6,
                            borderRadius: 8,
                            borderWidth: L.width,
                            borderStyle: L.dashed ? 'dashed' : 'solid',
                            borderColor: on ? colors.ink : L.border,
                            backgroundColor: L.bg,
                            opacity: show(c.id) ? 1 : 0.25,
                          }}
                        >
                          <Text style={{ fontFamily: isFull(c) ? fonts.sansSemi : fonts.sans, fontSize: 12, color: L.text }}>{c.title}</Text>
                        </Pressable>
                      );
                    })}
                  </View>
                </Card>
              );
            })}
        </View>
      ))}
    </Screen>
  );
}
