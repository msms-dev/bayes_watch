import React, { useMemo, useState } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { useProgress } from '../../engine/progress.tsx';
import { gymQueue } from '../../engine/state.ts';
import { cardsFor, conceptById } from '../../content/index.ts';
import { conceptStrength, upNext } from '../../engine/selectors.ts';
import { hashString } from '../../engine/random.ts';
import { nextLabel, type Rating } from '../../engine/srs.ts';
import { Body, Button, Card, H1, Kicker, Mono, Muted, Screen, Soft } from '../../components/ui.tsx';
import { McqBlock, RatingRow } from '../../components/learning.tsx';
import { colors } from '../../theme/tokens.ts';

type LogItem = { id: string; correct: boolean; when: string; rating: Rating };

export default function Gym() {
  const { state, now, rate } = useProgress();
  const router = useRouter();
  const [session, setSession] = useState<string[] | null>(null);
  const [seed, setSeed] = useState(0);
  const [idx, setIdx] = useState(0);
  const [answer, setAnswer] = useState<boolean | null>(null);
  const [log, setLog] = useState<LogItem[]>([]);
  const preview = useMemo(() => gymQueue(state, now, 8), [state, now]);

  const start = () => {
    setSession(preview);
    setIdx(0);
    setAnswer(null);
    setLog([]);
    setSeed((s) => s + 1);
  };

  if (!session) {
    const next = upNext(state, now, 1)[0];
    return (
      <Screen grid>
        <View style={{ gap: 6, paddingTop: 12 }}>
          <Kicker>DAILY RECALL</Kicker>
          <H1>Gym</H1>
          <Soft>Short mixed reviews of things you've learned, timed so you meet each one just before you'd forget it.</Soft>
        </View>
        {preview.length ? (
          <Card tone={colors.accent}>
            <Mono style={{ fontSize: 12, color: colors.accent }}>READY · {preview.length} CARDS</Mono>
            {preview.map((id) => (
              <View key={id} style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Body style={{ fontSize: 14, flex: 1 }} numberOfLines={1}>
                  {conceptById[id].title}
                </Body>
                <Mono style={{ fontSize: 12, color: colors.muted }}>{Math.round(conceptStrength(state, id, now) * 100)}%</Mono>
              </View>
            ))}
            <Button label="Start session →" onPress={start} />
          </Card>
        ) : (
          <Card>
            <Body>Nothing to review yet.</Body>
            <Muted>Finish a concept's Lock it in step and it joins your Gym, scheduled for just before you'd forget it.</Muted>
            {next ? <Button label={`Start with ${next.title} →`} onPress={() => router.push(`/concept/${next.id}`)} /> : null}
          </Card>
        )}
      </Screen>
    );
  }

  if (idx >= session.length) {
    const right = log.filter((l) => l.correct).length;
    return (
      <Screen footer={<Button label="Back home →" onPress={() => { setSession(null); router.push('/'); }} />}>
        <View style={{ gap: 6, paddingTop: 12 }}>
          <Kicker style={{ color: colors.good }}>SESSION COMPLETE</Kicker>
          <H1>Nice work</H1>
          <Soft>
            {right} of {log.length} right first time. Your ratings set when each one comes back.
          </Soft>
        </View>
        <Card style={{ paddingVertical: 4, gap: 0 }}>
          {log.map((l, i) => (
            <View key={l.id + i} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 48, borderBottomWidth: i < log.length - 1 ? 1 : 0, borderBottomColor: colors.border, gap: 10 }}>
              <Body style={{ fontSize: 14, flex: 1 }} numberOfLines={1}>
                {conceptById[l.id].title}
              </Body>
              <Mono style={{ fontSize: 12, color: l.correct ? colors.good : colors.warn }}>next in {l.when}</Mono>
            </View>
          ))}
        </Card>
        <Button kind="secondary" label="Run another session" onPress={start} />
      </Screen>
    );
  }

  const id = session[idx];
  const c = conceptById[id];
  const cards = cardsFor(c);
  const card = cards[hashString(id + seed + idx) % cards.length];
  const memory = state.concepts[id]?.memory;
  const onRate = (r: Rating) => {
    const when = nextLabel(memory, r, now);
    rate(id, r, answer);
    setLog((l) => [...l, { id, correct: !!answer, when, rating: r }]);
    setIdx((i) => i + 1);
    setAnswer(null);
  };

  return (
    <Screen>
      <View style={{ flexDirection: 'row', gap: 6, alignItems: 'center', paddingTop: 12 }}>
        {session.map((_, i) => (
          <View key={i} style={{ flex: 1, height: 6, borderRadius: 3, backgroundColor: i < idx ? colors.accent : i === idx ? '#2DD4BF66' : colors.border }} />
        ))}
        <Mono style={{ fontSize: 12, color: colors.muted, marginLeft: 6 }}>
          {idx + 1}/{session.length}
        </Mono>
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Kicker>{card.label ?? 'QUESTION'}</Kicker>
        <Mono style={{ fontSize: 11, color: colors.muted }} numberOfLines={1}>
          {c.title}
        </Mono>
      </View>
      <Card>
        <McqBlock key={id + idx} card={card} onAnswered={setAnswer} />
      </Card>
      {answer !== null ? (
        <Card>
          <Mono style={{ fontSize: 12, color: colors.muted }}>how well did you know it?</Mono>
          <RatingRow memory={memory} now={now} onRate={onRate} />
        </Card>
      ) : null}
    </Screen>
  );
}
