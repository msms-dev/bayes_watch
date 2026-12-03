import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useProgress } from '../../engine/progress.tsx';
import { caseById } from '../../content/cases.ts';
import { conceptById } from '../../content/index.ts';
import { BackHeader, Body, Button, Card, Chip, H1, Inset, Kicker, Label, Mono, Screen } from '../../components/ui.tsx';
import { CaseVisual } from '../../components/caseVisuals.tsx';
import { colors, fonts, radius } from '../../theme/tokens.ts';
import { shuffled } from '../../engine/random.ts';

export default function CaseScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const cf = id ? caseById[String(id)] : undefined;
  const { state, chooseInCase, openChapter } = useProgress();
  const router = useRouter();
  const saved = cf ? state.cases[cf.id] : undefined;
  const [chapter, setChapter] = useState(() => (cf && saved ? Math.min(saved.chapter, cf.chapters.length - 1) : 0));
  if (!cf) {
    return (
      <Screen>
        <BackHeader crumb="cases" />
        <H1>Case not found</H1>
      </Screen>
    );
  }
  const ch = cf.chapters[chapter];
  const pick = saved?.answers[chapter];
  const answered = pick !== undefined;
  const right = answered && ch.choices[pick].correct;
  const last = chapter === cf.chapters.length - 1;
  const goTo = (i: number) => {
    setChapter(i);
    openChapter(cf.id, i);
  };

  return (
    <Screen
      footer={
        answered ? (
          last ? (
            <Button label="Case solved · back to Case Files" onPress={() => router.back()} />
          ) : (
            <Button label={`Chapter ${chapter + 2}: ${cf.chapters[chapter + 1].title.toLowerCase()} →`} onPress={() => goTo(chapter + 1)} />
          )
        ) : undefined
      }
    >
      <BackHeader crumb={`cases / ${cf.collection}`} />
      <View style={{ gap: 6 }}>
        <Kicker>
          CHAPTER {chapter + 1} OF {cf.chapters.length} · {ch.title.toUpperCase()}
        </Kicker>
        <H1 style={{ fontSize: 24, lineHeight: 30 }}>{cf.title}</H1>
      </View>
      <View style={{ flexDirection: 'row', gap: 6 }} accessibilityLabel={`Chapter ${chapter + 1} of ${cf.chapters.length}`}>
        {cf.chapters.map((_, i) => {
          const done = saved?.answers[i] !== undefined;
          return (
            <Pressable key={i} accessibilityRole="button" accessibilityLabel={`Chapter ${i + 1}`} onPress={() => (i <= (saved?.chapter ?? 0) || done ? goTo(i) : undefined)} style={{ flex: 1, paddingVertical: 8 }}>
              <View style={{ height: 6, borderRadius: 3, backgroundColor: i === chapter ? colors.accent : done ? colors.good : colors.border }} />
            </Pressable>
          );
        })}
      </View>
      <Card>
        <Label>// the situation</Label>
        {ch.situation.map((p, i) => (
          <Body key={i}>{p}</Body>
        ))}
        {ch.visual ? <CaseVisual id={ch.visual} revealed={answered} /> : null}
      </Card>
      <Card tone={colors.accent}>
        <Label color={colors.accent}>// your call</Label>
        <Body>{ch.question}</Body>
        {shuffled(ch.choices.map((_, i) => i), `${cf.id}:${chapter}`).map((i, pos) => {
          const o = ch.choices[i];
          const isPick = pick === i;
          const border = answered && o.correct ? colors.good : answered && isPick ? colors.bad : colors.border;
          return (
            <Pressable
              key={i}
              accessibilityRole="button"
              disabled={answered}
              onPress={() => chooseInCase(cf.id, chapter, i)}
              style={{ minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: radius.sm, borderWidth: answered && (o.correct || isPick) ? 2 : 1, borderColor: border, backgroundColor: colors.bg }}
            >
              <Mono style={{ fontSize: 12, color: colors.muted }}>{'ABCD'[pos]}</Mono>
              <Body style={{ flex: 1, fontSize: 14 }}>{o.text}</Body>
              {answered && (o.correct || isPick) ? <Mono style={{ fontSize: 10, color: o.correct ? colors.good : colors.bad }}>{o.correct ? '✓' : '✗'}</Mono> : null}
            </Pressable>
          );
        })}
        {answered ? (
          <Inset tone={right ? colors.good : colors.warn}>
            <Mono style={{ fontSize: 12, color: right ? colors.good : colors.warn }}>{right ? 'GOOD CALL' : 'NOT QUITE'}</Mono>
            <Body style={{ fontSize: 14 }}>{ch.choices[pick].feedback}</Body>
          </Inset>
        ) : null}
      </Card>
      {answered ? (
        <>
          <Card>
            <Label>// takeaway</Label>
            <Body style={{ fontSize: 14, fontFamily: fonts.sansMedium }}>{ch.takeaway}</Body>
          </Card>
          <View style={{ gap: 8 }}>
            <Mono style={{ fontSize: 12, color: colors.muted }}>concepts in this chapter</Mono>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
              {ch.concepts.filter((c) => conceptById[c]).map((c) => (
                <Chip key={c} label={conceptById[c].title} onPress={() => router.push(`/concept/${c}`)} />
              ))}
            </View>
          </View>
        </>
      ) : null}
    </Screen>
  );
}
