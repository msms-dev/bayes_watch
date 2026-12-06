import { shuffled } from '../engine/random.ts';
import React, { useEffect, useRef, useState } from 'react';
import { useProgress } from '../engine/progress.tsx';
import { Keyboard, Pressable, Text, TextInput, View } from 'react-native';
import type { Formula, FormulaToken, McqCard, TryIt } from '../engine/types.ts';
import { colors, fonts, radius, roleColor, type FormulaRole } from '../theme/tokens.ts';
import { Body, Button, Card, Inset, KEYBOARD_DONE_ID, Label, Mono, Muted, Soft } from './ui.tsx';
import { Achievement } from './achievement.tsx';
import { Monty } from './monty.tsx';
import { nextLabel, type Memory, type Rating } from '../engine/srs.ts';

/** Keep each token on one line: spaces inside a token become non-breaking. */
const keepTogether = (text: string) => text.replace(/(\S) (?=\S)/g, '$1\u00A0');

export function FormulaLine({ tokens, size: requested, visibleParts }: { tokens: FormulaToken[]; size?: number; visibleParts?: Set<string> | null }) {
  // Long formulas get a slightly smaller size so they wrap less on a phone.
  const length = tokens.reduce((n, t) => n + t.text.length, 0);
  const size = requested ?? (length > 34 ? 18 : length > 24 ? 20 : 24);
  return (
    <Text style={{ fontFamily: fonts.monoBold, fontSize: size, lineHeight: size * 1.5, color: colors.ink, textAlign: 'center' }}>
      {tokens.map((t, i) => {
        const hidden = visibleParts && t.part ? !visibleParts.has(t.part) : false;
        return (
          <Text
            key={i}
            style={{
              color: roleColor[t.role],
              opacity: hidden ? 0.15 : 1,
              fontSize: t.sub ? size * 0.55 : size,
              lineHeight: size * 1.5,
            }}
          >
            {keepTogether(t.text)}
          </Text>
        );
      })}
    </Text>
  );
}

/** Formula with tappable labelled parts and an optional animated build-up. */
export function FormulaExplorer({ formula }: { formula: Formula }) {
  const { state } = useProgress();
  const [sel, setSel] = useState(formula.parts[0]?.key);
  const [shown, setShown] = useState<Set<string> | null>(null);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const part = formula.parts.find((p) => p.key === sel) ?? formula.parts[0];
  // Build-up order: the teaching order of the parts (ingredients first, result last).
  const order = formula.parts.map((p) => p.key);
  useEffect(() => () => { if (timer.current) clearInterval(timer.current); }, []);
  const play = () => {
    if (timer.current) clearInterval(timer.current);
    if (state.settings.reduceMotion) {
      setShown(null);
      setSel(order[0]);
      return;
    }
    let i = 0;
    setShown(new Set([order[0]]));
    setSel(order[0]);
    timer.current = setInterval(() => {
      i += 1;
      if (i >= order.length) {
        if (timer.current) clearInterval(timer.current);
        setTimeout(() => setShown(null), 1800);
        return;
      }
      setShown(new Set(order.slice(0, i + 1)));
      setSel(order[i]);
    }, 1800);
  };
  return (
    <View style={{ gap: 10 }}>
      <FormulaLine tokens={formula.tokens} visibleParts={shown} />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
        <Muted style={{ flex: 1 }}>Tap a part to see what it does</Muted>
        <Pressable
          accessibilityRole="button"
          onPress={play}
          style={{ minHeight: 32, paddingHorizontal: 12, borderRadius: radius.sm, borderWidth: 1, borderColor: colors.accent, justifyContent: 'center' }}
        >
          <Text style={{ fontFamily: fonts.mono, fontSize: 12, color: colors.accent }}>{shown ? 'Building…' : 'Play build-up'}</Text>
        </Pressable>
      </View>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {formula.parts.map((p) => {
          const on = p.key === sel;
          const c = roleColor[p.role];
          return (
            <Pressable
              key={p.key}
              accessibilityRole="button"
              accessibilityState={{ selected: on }}
              onPress={() => {
                if (timer.current) clearInterval(timer.current);
                setShown(null);
                setSel(p.key);
              }}
              style={{ minHeight: 36, paddingHorizontal: 12, borderRadius: radius.sm, borderWidth: 2, borderColor: c, backgroundColor: on ? c : 'transparent', justifyContent: 'center' }}
            >
              <Text style={{ fontFamily: fonts.mono, fontSize: 12, color: on ? colors.onAccent : c }}>{p.label}</Text>
            </Pressable>
          );
        })}
      </View>
      {part ? (
        <Inset>
          <Body style={{ fontSize: 14 }}>{part.explain}</Body>
        </Inset>
      ) : null}
    </View>
  );
}

/** A multiple-choice question with feedback after the pick. */
export function McqBlock({
  card,
  onAnswered,
  compact,
}: {
  card: McqCard;
  onAnswered?: (correct: boolean) => void;
  compact?: boolean;
}) {
  const [pick, setPick] = useState<number | null>(null);
  const answered = pick !== null;
  const right = pick === card.answer;
  return (
    <View style={{ gap: 10 }}>
      {!compact ? <Body style={{ fontSize: 16 }}>{card.q}</Body> : null}
      {shuffled(card.options.map((_, i) => i), card.q).map((i, pos) => {
        const o = card.options[i];
        const isRight = i === card.answer;
        const isPick = i === pick;
        const border = answered && isRight ? colors.good : answered && isPick ? colors.bad : colors.border;
        return (
          <Pressable
            key={i}
            accessibilityRole="button"
            accessibilityLabel={o}
            disabled={answered}
            onPress={() => {
              setPick(i);
              onAnswered?.(i === card.answer);
            }}
            style={{ minHeight: 48, flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 12, paddingVertical: 10, borderRadius: radius.sm, borderWidth: answered && (isRight || isPick) ? 2 : 1, borderColor: border, backgroundColor: colors.surfaceInset }}
          >
            <Mono style={{ color: colors.muted, fontSize: 12 }}>{'ABCDEF'[pos]}</Mono>
            <Text style={{ flex: 1, fontFamily: fonts.sans, fontSize: 14, lineHeight: 20, color: colors.ink }}>{o}</Text>
            {answered && (isRight || isPick) ? (
              <Mono style={{ fontSize: 10, color: isRight ? colors.good : colors.bad }}>{isRight ? 'CORRECT' : 'YOUR PICK'}</Mono>
            ) : null}
          </Pressable>
        );
      })}
      {answered ? (
        <Inset tone={right ? colors.good : colors.warn}>
          <Mono style={{ fontSize: 12, color: right ? colors.good : colors.warn }}>{right ? 'CORRECT' : 'NOT QUITE'}</Mono>
          <Body style={{ fontSize: 14 }}>{card.why}</Body>
        </Inset>
      ) : null}
    </View>
  );
}

const ratingColors: Record<Rating, string> = { again: colors.bad, hard: colors.warn, good: colors.accent, easy: colors.good };

export function RatingRow({ memory, now, onRate, chosen }: { memory?: Memory; now: number; onRate: (r: Rating) => void; chosen?: Rating | null }) {
  const items: { r: Rating; label: string }[] = [
    { r: 'again', label: 'Again' },
    { r: 'hard', label: 'Hard' },
    { r: 'good', label: 'Good' },
    { r: 'easy', label: 'Easy' },
  ];
  return (
    <View style={{ flexDirection: 'row', gap: 6 }}>
      {items.map(({ r, label }) => {
        const on = chosen === r;
        const c = ratingColors[r];
        return (
          <Pressable
            key={r}
            accessibilityRole="button"
            accessibilityLabel={`${label}: next review in ${nextLabel(memory, r, now)}`}
            onPress={() => onRate(r)}
            style={{ flex: 1, minHeight: 56, borderRadius: radius.sm, borderWidth: 1, borderColor: on ? c : colors.border, backgroundColor: on ? c : 'transparent', alignItems: 'center', justifyContent: 'center', gap: 2 }}
          >
            <Text style={{ fontFamily: fonts.sansSemi, fontSize: 14, color: on ? colors.onAccent : c }}>{label}</Text>
            <Text style={{ fontFamily: fonts.mono, fontSize: 10, color: on ? colors.onAccent : c, opacity: 0.85 }}>{nextLabel(memory, r, now)}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

function parseNum(v: string): number {
  return parseFloat(v.replace('−', '-').replace(',', '.').replace(/\s/g, ''));
}

export function TryItBlock({ tryIt, onSolved }: { tryIt: TryIt; onSolved: () => void }) {
  const [values, setValues] = useState<string[]>(tryIt.yourTurn.fields.map(() => ''));
  const [result, setResult] = useState<{ kind: 'right' | 'hint' | 'shown'; index?: number } | null>(null);
  const [attempts, setAttempts] = useState(0);
  const { state } = useProgress();
  const check = () => {
    if (result?.kind === 'right' || result?.kind === 'shown') return;
    Keyboard.dismiss();
    setAttempts((a) => a + 1);
    const wrong = tryIt.yourTurn.fields.findIndex((f, i) => {
      const v = parseNum(values[i]);
      return !(Math.abs(v - f.answer) <= (f.tolerance ?? 0.011));
    });
    if (wrong === -1) {
      setResult({ kind: 'right' });
      onSolved();
    } else setResult({ kind: 'hint', index: wrong });
  };
  const reveal = () => {
    setValues(tryIt.yourTurn.fields.map((f) => String(f.answer)));
    setResult({ kind: 'shown' });
    onSolved();
  };
  return (
    <View style={{ gap: 14 }}>
      <Card>
        <Label>the setup</Label>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {tryIt.setup.map((x, i) => (
            <Inset key={i} style={{ flexGrow: 1, minWidth: 96 }}>
              <Mono style={{ fontSize: 11, color: colors.muted }}>{x.label}</Mono>
              <Mono style={{ fontFamily: fonts.monoBold, color: x.role ? roleColor[x.role] : colors.ink }}>{x.value}</Mono>
            </Inset>
          ))}
        </View>
        {tryIt.note ? <Soft>{tryIt.note}</Soft> : null}
      </Card>
      <Card>
        <Label>{tryIt.worked.title.toLowerCase()}</Label>
        {tryIt.worked.steps.map((st, i) => (
          <View key={i} style={{ flexDirection: 'row', gap: 10 }}>
            <Mono style={{ color: colors.muted, fontSize: 13 }}>{i + 1}.</Mono>
            <Body style={{ flex: 1, fontSize: 14 }}>{st}</Body>
          </View>
        ))}
        <Inset>
          <Mono style={{ fontSize: 13, color: colors.inkSoft }}>{tryIt.worked.result}</Mono>
        </Inset>
      </Card>
      <Card tone={colors.accent}>
        <Label color={colors.accent}>your turn</Label>
        <Body style={{ fontSize: 14 }}>{tryIt.yourTurn.prompt}</Body>
        {tryIt.yourTurn.fields.map((f, i) => (
          <View key={i} style={{ gap: 6 }}>
            <Mono style={{ fontSize: 13, color: f.role ? roleColor[f.role as FormulaRole] : colors.ink }}>{f.label}</Mono>
            {f.choices ? (
              <View accessibilityRole="radiogroup" accessibilityLabel={f.label} style={{ gap: 6 }}>
                {f.choices.map((ch, k) => {
                  const on = values[i] === String(k);
                  return (
                    <Pressable
                      key={k}
                      accessibilityRole="radio"
                      accessibilityState={{ checked: on }}
                      onPress={() => {
                        if (result?.kind === 'right' || result?.kind === 'shown') return;
                        setValues((vs) => vs.map((v, j) => (j === i ? String(k) : v)));
                      }}
                      style={{ flexDirection: 'row', gap: 10, alignItems: 'center', minHeight: 44, paddingVertical: 8, paddingHorizontal: 12, borderRadius: radius.sm, borderWidth: on ? 2 : 1, borderColor: on ? colors.accent : colors.border, backgroundColor: on ? colors.learningFill : colors.bg }}
                    >
                      <View style={{ width: 18, height: 18, borderRadius: 9, borderWidth: 2, borderColor: on ? colors.accent : colors.borderStrong, alignItems: 'center', justifyContent: 'center' }}>
                        {on ? <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: colors.accent }} /> : null}
                      </View>
                      <Body style={{ flex: 1, fontSize: 14 }}>{ch}</Body>
                    </Pressable>
                  );
                })}
              </View>
            ) : (
            <TextInput
              accessibilityLabel={f.label}
              value={values[i]}
              onChangeText={(t) => setValues((vs) => vs.map((v, j) => (j === i ? t : v)))}
              keyboardType="numbers-and-punctuation"
              returnKeyType="done"
              inputAccessoryViewID={KEYBOARD_DONE_ID}
              placeholder="your answer"
              placeholderTextColor={colors.muted}
              style={{ height: 44, borderRadius: radius.sm, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.bg, color: colors.ink, paddingHorizontal: 12, fontFamily: fonts.mono, fontSize: 16 }}
            />
            )}
          </View>
        ))}
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <Button label="Check" onPress={check} style={{ flex: 1, minHeight: 44, borderRadius: radius.sm }} />
          <Button label="Show me" kind="secondary" onPress={reveal} style={{ flex: 1 }} />
        </View>
        {result?.kind === 'right' ? (
          <Achievement
            title={attempts <= 1 ? 'Solved first time' : `Solved in ${attempts} tries`}
            detail={tryIt.yourTurn.success}
            monty={attempts <= 1 ? 'cheer' : 'proud'}
          />
        ) : result ? (
          <View style={{ flexDirection: 'row', gap: 8, alignItems: 'flex-start' }}>
          {state.settings.monty ? <Monty size={40} mood="thinking" style={{ marginTop: 4 }} /> : null}
          <Inset tone={result.kind === 'shown' ? colors.accent : colors.warn} style={{ flex: 1 }}>
            <Mono style={{ fontSize: 12, color: result.kind === 'shown' ? colors.accent : colors.warn }}>
              {result.kind === 'shown' ? "HERE'S THE WORKING" : `CHECK ANSWER ${(result.index ?? 0) + 1}`}
            </Mono>
            <Body style={{ fontSize: 14 }}>
              {result.kind === 'shown' ? tryIt.yourTurn.solution : tryIt.yourTurn.hints[result.index ?? 0] ?? tryIt.yourTurn.hints[0]}
            </Body>
          </Inset>
          </View>
        ) : null}
      </Card>
    </View>
  );
}
