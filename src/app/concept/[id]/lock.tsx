import React, { useState } from 'react';
import { TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { useProgress } from '../../../engine/progress.tsx';
import { cardsFor } from '../../../content/index.ts';
import { Body, Button, Card, Inset, KEYBOARD_DONE_ID, Label, Mono, Muted } from '../../../components/ui.tsx';
import { McqBlock, RatingRow } from '../../../components/learning.tsx';
import { Achievement } from '../../../components/achievement.tsx';
import { availableSteps } from '../../../engine/selectors.ts';
import { NotFound, StepScreen, useConceptParam } from '../../../components/conceptCommon.tsx';
import { nextLabel, type Rating } from '../../../engine/srs.ts';
import { colors, fonts, radius } from '../../../theme/tokens.ts';

export default function LockItIn() {
  const c = useConceptParam();
  const router = useRouter();
  const { state, now, rate } = useProgress();
  const [results, setResults] = useState<Record<number, boolean>>({});
  const [text, setText] = useState('');
  const [showModel, setShowModel] = useState(false);
  const [rated, setRated] = useState<Rating | null>(null);
  const [ratedLabel, setRatedLabel] = useState('');
  // Keep the review intervals shown on the buttons as they were before rating.
  const [memoryBefore] = useState(() => (c ? state.concepts[c.id]?.memory : undefined));
  if (!c) return <NotFound />;
  const cards = cardsFor(c).slice(0, 2);
  const memory = state.concepts[c.id]?.memory;
  const answered = Object.keys(results).length;
  const correct = answered ? Object.values(results).every(Boolean) : null;

  const onRate = (r: Rating) => {
    if (rated) return;
    setRated(r);
    setRatedLabel(nextLabel(memory, r, now));
    rate(c.id, r, correct);
  };

  return (
    <StepScreen
      concept={c}
      step="lock"
      title="Recall check"
      intro="A few quick questions, then tell the app how it felt. That sets when you'll see this again."
      footer={rated ? <Button label="Done · back to Home" onPress={() => router.navigate('/')} /> : undefined}
    >
      {cards.map((card, i) => (
        <Card key={i}>
          <Label>{i + 1} · {(card.label ?? 'question').toLowerCase()}</Label>
          <McqBlock card={card} onAnswered={(ok) => setResults((r) => ({ ...r, [i]: ok }))} />
        </Card>
      ))}
      {c.explain ? (
        <Card>
          <Label>{cards.length + 1} · explain it back</Label>
          <Body>{c.explain.prompt}</Body>
          <TextInput
            accessibilityLabel={c.explain.prompt}
            multiline
            inputAccessoryViewID={KEYBOARD_DONE_ID}
            value={text}
            onChangeText={setText}
            placeholder="Type your answer in your own words"
            placeholderTextColor={colors.muted}
            style={{ minHeight: 84, borderRadius: radius.sm, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.bg, color: colors.ink, padding: 12, fontFamily: fonts.sans, fontSize: 15, textAlignVertical: 'top' }}
          />
          <Button kind="secondary" label={showModel ? 'Hide the model answer' : 'Compare with a model answer'} onPress={() => setShowModel((v) => !v)} />
          {showModel ? (
            <Inset>
              <Mono style={{ fontSize: 11, color: colors.muted }}>A GOOD ANSWER</Mono>
              <Body style={{ fontSize: 14 }}>{c.explain.model}</Body>
              <Muted>{c.explain.check}</Muted>
            </Inset>
          ) : null}
        </Card>
      ) : null}
      <Card>
        <Label>how did that feel?</Label>
        <RatingRow memory={rated ? memoryBefore : memory} now={now} onRate={onRate} chosen={rated} />
        <Mono style={{ fontSize: 12, color: colors.muted }}>
          {rated ? `next review in ${ratedLabel} · added to your Gym` : 'your answer sets the next review'}
        </Mono>
      </Card>
      {rated ? (
        <Achievement
          title="Concept complete"
          monty="cheer"
          detail={`${c.title} is locked in. You'll see it again in ${ratedLabel}.`}
          stats={[
            { label: 'steps', value: `${availableSteps(c).filter((st) => state.concepts[c.id]?.steps[st] || st === 'lock').length}/${availableSteps(c).length}` },
            ...(answered ? [{ label: 'recall', value: `${Object.values(results).filter(Boolean).length}/${answered}` }] : []),
          ]}
        />
      ) : null}
    </StepScreen>
  );
}
