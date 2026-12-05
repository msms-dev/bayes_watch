import React, { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useProgress } from '../../../engine/progress.tsx';
import { conceptById, prereqsOf, unlocksOf } from '../../../content/index.ts';
import { Body, Bullets, Card, Chip, Label, Mono, Rich } from '../../../components/ui.tsx';
import { MoreDetail } from '../../../components/moreDetail.tsx';
import { FormulaExplorer } from '../../../components/learning.tsx';
import { ConceptVisual } from '../../../components/visuals.tsx';
import { NextButton, NotFound, StepScreen, useConceptParam } from '../../../components/conceptCommon.tsx';
import { colors, fonts } from '../../../theme/tokens.ts';

const sub = { fontFamily: fonts.sansSemi, fontSize: 15, color: colors.ink, marginTop: 4 } as const;

export default function SeeIt() {
  const c = useConceptParam();
  const { completeStep, state } = useProgress();
  const router = useRouter();
  const [codeOpen, setCodeOpen] = useState(false);
  if (!c) return <NotFound />;
  const plain = c.plain ?? [`Picture it: ${c.hook}.`, `Why it matters: ${c.why}.`];
  const links = [...prereqsOf(c.id), ...unlocksOf(c.id)].slice(0, 6);
  const code = state.settings.code && c.code ? (state.settings.codeLang === 'sql' ? c.code.sql : state.settings.codeLang === 'both' ? [c.code.python, c.code.sql].filter(Boolean).join('\n\n-- SQL --\n') : c.code.python) ?? c.code.python ?? c.code.sql : undefined;

  return (
    <StepScreen concept={c} step="see" title={c.title} intro={c.oneLiner} footer={<NextButton concept={c} step="see" onPress={() => completeStep(c.id, 'see')} />}>
      <ConceptVisual id={c.visual} conceptId={c.id} playground={c.playground} hook={c.hook} />
      <Card>
        <Label>Overview & mechanics</Label>
        {plain.map((p, i) => (
          <Body key={i}>{p}</Body>
        ))}
        {c.detail ? (
          <>
            <Text style={sub}>How it works</Text>
            <Rich text={c.detail.mechanics} />
            <MoreDetail detail={c.detail} />
          </>
        ) : null}
      </Card>
      {c.formula ? (
        <Card>
          <Label>formula</Label>
          <FormulaExplorer formula={c.formula} />
        </Card>
      ) : null}
      {c.useWhen ? (
        <Card>
          <Label color={colors.good}>+ use it when</Label>
          <Bullets items={c.useWhen} />
        </Card>
      ) : null}
      {c.watchOut ? (
        <Card>
          <Label color={colors.warn}>! watch out for</Label>
          <View style={{ gap: 8 }}>
            {c.watchOut.map((w, i) => (
              <View key={i} style={{ flexDirection: 'row', gap: 10 }}>
                <Body style={{ color: colors.warn, fontSize: 14 }}>•</Body>
                <Rich text={w} style={{ flex: 1, fontSize: 14 }} />
              </View>
            ))}
          </View>
        </Card>
      ) : null}
      {c.notWhen ? (
        <Card>
          <Label color={colors.bad}>× not the right tool when</Label>
          <Bullets items={c.notWhen} />
        </Card>
      ) : null}
      {c.inWork ? (
        <Card>
          <Label>in your work</Label>
          <Body style={{ fontSize: 14 }}>{c.inWork}</Body>
        </Card>
      ) : null}
      {links.length ? (
        <View style={{ gap: 8 }}>
          <Label>→ connects to</Label>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
            {links.map((p) => (
              <Chip key={p} label={conceptById[p].title} onPress={() => router.push(`/concept/${p}`)} />
            ))}
          </View>
        </View>
      ) : null}
      {code ? (
        <Card>
          <Pressable accessibilityRole="button" onPress={() => setCodeOpen((o) => !o)} style={{ minHeight: 32, justifyContent: 'center' }}>
            <Label>{codeOpen ? '▾' : '▸'} the line you'd write</Label>
          </Pressable>
          {codeOpen ? (
            <View style={{ backgroundColor: colors.bg, borderRadius: 8, padding: 12, borderWidth: 1, borderColor: colors.border }}>
              <Mono style={{ fontSize: 12, lineHeight: 18, fontFamily: fonts.mono, color: colors.inkSoft }}>{code}</Mono>
            </View>
          ) : null}
        </Card>
      ) : null}
    </StepScreen>
  );
}
