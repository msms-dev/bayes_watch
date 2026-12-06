import React, { useMemo, useState } from 'react';
import { Pressable, TextInput, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useProgress } from '../../engine/progress.tsx';
import { bandProgress, continueConcept, didSomethingToday, fadingConcepts, nextStepFor, stepMeta, todaySummary, upNext, type TodaySummary } from '../../engine/selectors.ts';
import { dueConcepts } from '../../engine/state.ts';
import { pathSummary } from '../../engine/path.ts';
import { goalById } from '../../engine/profile.ts';
import { streak , strength } from '../../engine/srs.ts';
import { Monty, MontySays, type MontyMood } from '../../components/monty.tsx';
import { bands, searchConcepts } from '../../content/index.ts';
import { casesForYou } from '../../content/caseOrder.ts';
import { Bar, Body, Button, Card, H1, Kicker, Label, Mono, Muted, Screen } from '../../components/ui.tsx';
import { CheckIcon, ChevronIcon, FlameIcon, SearchIcon } from '../../components/icons.tsx';
import { FirstLessonPointer } from '../../components/guide.tsx';
import { colors, fonts, radius } from '../../theme/tokens.ts';

function greeting(now: number): string {
  const d = new Date(now);
  const day = d.toLocaleDateString('en-GB', { weekday: 'long' }).toUpperCase();
  const h = d.getHours();
  const part = h < 5 ? 'TONIGHT' : h < 12 ? 'THIS MORNING' : h < 18 ? 'THIS AFTERNOON' : 'TONIGHT';
  return `${day} · ${part}`;
}

function SessionRow({ n, color, title, sub, mins, onPress }: { n: number; color: string; title: string; sub: string; mins: string; onPress: () => void }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 52, borderBottomWidth: 1, borderBottomColor: colors.border, paddingVertical: 6 }}>
      <View style={{ width: 32, height: 32, borderRadius: 8, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center' }}>
        <Mono style={{ fontSize: 12, color, fontFamily: fonts.monoBold }}>{n}</Mono>
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Body style={{ fontFamily: fonts.sansSemi }}>{title}</Body>
        <Muted>{sub}</Muted>
      </View>
      <Muted>{mins}</Muted>
    </Pressable>
  );
}

function DoneToday({ t, goal, onOpen, monty }: { t: TodaySummary; goal: number; onOpen: (href: string) => void; monty: boolean }) {
  const [w, setW] = useState(0);
  const f = Math.min(1, t.minutes / goal);
  return (
    <Card tone={colors.accent}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        <Label color={colors.accent}>done today</Label>
        <Mono style={{ fontSize: 12, color: colors.muted }}>
          {t.minutes} of {goal} min
        </Mono>
      </View>
      {/* Monty walks along today's progress, and sits proudly at the end once the goal is met. */}
      <View onLayout={(e) => setW(e.nativeEvent.layout.width)} style={{ paddingTop: monty ? 30 : 0 }}>
        {monty && w ? <Monty size={36} still mood={f >= 1 ? 'proud' : 'happy'} style={{ position: 'absolute', top: -4, left: Math.max(0, Math.min(w - 36, f * w - 18)) }} /> : null}
        <Bar value={t.minutes / goal} color={colors.accent} />
      </View>
      {t.concepts.map((c) => (
        <Pressable key={c.id} accessibilityRole="button" onPress={() => onOpen(`/concept/${c.id}`)} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 48, borderBottomWidth: 1, borderBottomColor: colors.border, paddingVertical: 6 }}>
          <View style={{ width: 28, height: 28, borderRadius: 14, borderWidth: 1.5, borderColor: c.completed ? colors.accent : colors.border, alignItems: 'center', justifyContent: 'center' }}>
            {c.completed ? <CheckIcon color={colors.accent} size={14} /> : <Mono style={{ fontSize: 11, color: colors.muted }}>{c.steps.length}</Mono>}
          </View>
          <View style={{ flex: 1, gap: 2 }}>
            <Body style={{ fontFamily: fonts.sansSemi }}>{c.title}</Body>
            <Muted>{c.completed ? `Locked in · ${c.steps.length} step${c.steps.length === 1 ? '' : 's'} today` : `In progress · ${c.steps.map((st) => stepMeta[st].name).join(' · ')}`}</Muted>
          </View>
        </Pressable>
      ))}
      {t.reviews ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 44 }}>
          <View style={{ width: 28, alignItems: 'center' }}>
            <Mono style={{ fontSize: 12, color: colors.warn }}>{t.reviews}</Mono>
          </View>
          <Body style={{ flex: 1 }}>
            Gym review{t.reviews === 1 ? '' : 's'} · {t.reviewsCorrect} recalled correctly
          </Body>
        </View>
      ) : null}
      {t.caseChapters.map((cc) => (
        <View key={cc.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 44 }}>
          <View style={{ width: 28, alignItems: 'center' }}>
            <Mono style={{ fontSize: 12, color: colors.accent }}>{cc.chapters}</Mono>
          </View>
          <Body style={{ flex: 1 }}>
            {cc.title} · {cc.chapters} chapter{cc.chapters === 1 ? '' : 's'}
          </Body>
        </View>
      ))}
    </Card>
  );
}

const workPrompts: { id: string; prompt: string }[] = [
  { id: 'cross-validation', prompt: "Used cross-validation this week? See what it's really doing, and where it can mislead you." },
  { id: 'data-leakage', prompt: 'Model scoring suspiciously well? Check the five most common ways answers leak into features.' },
  { id: 'precision-recall', prompt: 'Setting an alert threshold? See how precision and recall trade off, and why rare events hurt precision.' },
  { id: 'calibration', prompt: 'Using predicted probabilities to drive spend? Check whether your model\u2019s 70% really means 70%.' },
  { id: 'gradient-descent', prompt: "Calling .fit() on a boosted model or neural net? Watch what's happening inside, step by step." },
  { id: 'ab-testing', prompt: 'Reading an A/B test? Check power, peeking and sample-ratio mismatch before you trust it.' },
  { id: 'regularisation', prompt: 'Tuning alpha or lambda? See exactly what the penalty does to your weights.' },
  { id: 'confidence-intervals', prompt: 'Reporting a metric? Add an honest margin of error in one line.' },
];

/** Your path: goal, progress, the next milestone and the next few concepts. Or an invitation to build one. */
function PathCard({ onOpen }: { onOpen: (href: string) => void }) {
  const { state, now } = useProgress();
  const sum = pathSummary(state, now, 3);
  if (!state.profile || !sum) {
    return (
      <Card tone={colors.accent}>
        <Label color={colors.accent}>Your path</Label>
        <View style={{ flexDirection: 'row', gap: 12, alignItems: 'center' }}>
          {state.settings.monty ? <Monty size={52} mood="curious" /> : null}
          <Body style={{ flex: 1, fontSize: 15 }}>Tell me where you want to get to and what you already know, and I’ll build a path that skips the bits you’ve done.</Body>
        </View>
        <Button label="Build my path →" onPress={() => onOpen('/profile')} />
      </Card>
    );
  }
  const goal = goalById[state.profile.goal];
  const pct = sum.total ? sum.done / sum.total : 1;
  return (
    <Card>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Label color={colors.accent}>Your path</Label>
        <Pressable accessibilityRole="button" accessibilityLabel="Edit your path" onPress={() => onOpen('/profile')} hitSlop={8}>
          <Muted style={{ color: colors.accent, fontFamily: fonts.sansSemi }}>Edit</Muted>
        </Pressable>
      </View>
      <Body style={{ fontFamily: fonts.sansSemi, fontSize: 17 }}>{goal.title}</Body>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
        <Bar value={pct} color={colors.accent} height={8} />
        <Mono style={{ fontSize: 12, color: colors.muted }}>{sum.done} of {sum.total}</Mono>
      </View>
      {sum.milestone ? (
        <Muted>
          Next milestone: <Muted style={{ fontFamily: fonts.sansSemi, color: colors.ink }}>{sum.milestone.title}</Muted> · {sum.milestone.done} of {sum.milestone.total} done
        </Muted>
      ) : <Muted>Path complete. The Atlas has plenty more whenever you’re ready.</Muted>}
      {sum.next.map((c, i) => (
        <Pressable key={c.id} accessibilityRole="button" onPress={() => onOpen(`/concept/${c.id}`)} style={{ flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 40, borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 8 }}>
          <Mono style={{ width: 18, color: i === 0 ? colors.accent : colors.muted, fontFamily: fonts.monoBold }}>{i + 1}</Mono>
          <Body style={{ flex: 1, fontSize: 14, fontFamily: i === 0 ? fonts.sansSemi : fonts.sans }} numberOfLines={1}>{c.title}</Body>
          <Mono style={{ color: colors.muted }}>›</Mono>
        </Pressable>
      ))}
    </Card>
  );
}

export default function Home() {
  const { state, now, dismissPointer } = useProgress();
  const router = useRouter();
  const [q, setQ] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const results = useMemo(() => searchConcepts(q), [q]);
  const activeDays = new Set(Object.keys(state.activity).filter((k) => state.activity[k] > 0));
  const days = streak(activeDays, now);
  const due = dueConcepts(state, now);
  const cont = continueConcept(state, now);
  const next = upNext(state, now, 1)[0];
  const fading = fadingConcepts(state, now, 3);
  const openCase = casesForYou(state).find((cf) => {
    const p = state.cases[cf.id];
    return !p || Object.keys(p.answers).length < cf.chapters.length;
  });
  const casePos = openCase ? Math.min(Object.keys(state.cases[openCase.id]?.answers ?? {}).length, openCase.chapters.length - 1) : 0;

  const rows: React.ReactNode[] = [];
  let n = 1;
  if (due.length) rows.push(<SessionRow key="gym" n={n++} color={colors.warn} title={`Gym: ${due.length} review${due.length === 1 ? '' : 's'}`} sub="the concepts you're about to forget" mins={`${Math.max(2, Math.round(due.length * 0.7))} min`} onPress={() => router.push('/gym')} />);
  if (cont) {
    const st = nextStepFor(cont, state, state.settings.startAt);
    rows.push(<SessionRow key="cont" n={n++} color={colors.param} title={`Continue: ${cont.title}`} sub={`Step ${stepMeta[st].n} · ${stepMeta[st].name}`} mins="6 min" onPress={() => router.push(`/concept/${cont.id}/${st}`)} />);
  }
  if (next && (!cont || next.id !== cont.id)) rows.push(<SessionRow key="next" n={n++} color={colors.accent} title={`New: ${next.title}`} sub={next.hook} mins={`${next.minutes ?? (next.plain ? 12 : 4)} min`} onPress={() => router.push(`/concept/${next.id}`)} />);
  if (openCase) rows.push(<SessionRow key="case" n={n++} color={colors.accent} title={`Case file: ${openCase.title}`} sub={`Chapter ${casePos + 1} · ${openCase.chapters[casePos].title}`} mins="4 min" onPress={() => router.push(`/case/${openCase.id}`)} />);
  const today = todaySummary(state, now);
  const didToday = didSomethingToday(today);
  const work = workPrompts[Math.floor(now / 86400000) % workPrompts.length];
  const mapRows = bands.map((b) => ({ b, p: bandProgress(state, b.id, now) })).filter((r) => r.p > 0);
  // Monty's mood follows how today is going.
  const lastActive = Math.max(0, ...Object.keys(state.activity).filter((k) => state.activity[k] > 0).map((k) => new Date(k).getTime()));
  const away = Object.keys(state.concepts).length > 0 && !didToday && now - lastActive > 2 * 86400000;
  const mood: MontyMood = today.minutes >= state.settings.goal ? 'proud' : didToday ? 'happy' : away ? 'sleepy' : due.length ? 'curious' : 'happy';
  const nudge = away
    ? 'Welcome back. A few ideas have gone quiet. Five minutes will wake them up.'
    : due.length && !didToday
      ? `${due.length} idea${due.length === 1 ? ' is' : 's are'} starting to fade. Let's rescue ${due.length === 1 ? 'it' : 'them'} first.`
      : days >= 3 && !didToday
        ? `${days} days in a row. Keep it going today?`
        : null;
  const startHref = due.length ? '/gym' : cont ? `/concept/${cont.id}` : next ? `/concept/${next.id}` : '/atlas';

  return (
    <Screen grid>
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end', paddingTop: 8 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, height: 36, paddingHorizontal: 10, borderRadius: 18, backgroundColor: colors.surface }}>
            <FlameIcon color={colors.warn} />
            <Mono style={{ fontSize: 12, color: colors.warn, fontFamily: fonts.monoBold }}>{days}</Mono>
          </View>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={searchOpen ? 'Close search' : 'Search concepts'}
            onPress={() => {
              if (searchOpen) setQ('');
              setSearchOpen(!searchOpen);
            }}
            style={{ width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: searchOpen ? colors.borderStrong : colors.surface }}
          >
            <SearchIcon color={searchOpen ? colors.ink : colors.muted} />
          </Pressable>
        </View>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: -6 }}>
        {state.settings.monty ? <Monty size={104} mood={mood} /> : null}
        <View style={{ gap: 6, flex: 1 }}>
          <Kicker>{greeting(now)}</Kicker>
          <H1>{didToday ? (today.minutes >= state.settings.goal ? 'Goal met for today' : 'Good progress today') : Object.keys(state.concepts).length ? `Ready for ${state.settings.goal} minutes?` : 'Welcome to Monty'}</H1>
        </View>
      </View>

      {searchOpen ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10, height: 46, paddingHorizontal: 12, backgroundColor: colors.surface, borderRadius: radius.md }}>
          <SearchIcon color={colors.muted} />
          <TextInput
            accessibilityLabel="Search concepts"
            autoFocus
            value={q}
            onChangeText={setQ}
            placeholder="A concept, or a tool you use, like SHAP"
            placeholderTextColor={colors.muted}
            style={{ flex: 1, color: colors.ink, fontFamily: fonts.sans, fontSize: 15, height: 44 }}
            returnKeyType="search"
          />
        </View>
      ) : null}
      {q.trim() ? (
        <Card style={{ paddingVertical: 4, gap: 0 }}>
          {results.length === 0 ? (
            <Muted style={{ paddingVertical: 12 }}>No matches yet. Try a broader word.</Muted>
          ) : (
            results.map((c, i) => (
              <Pressable key={c.id} accessibilityRole="button" onPress={() => router.push(`/concept/${c.id}`)} style={{ minHeight: 50, paddingVertical: 8, borderBottomWidth: i < results.length - 1 ? 1 : 0, borderBottomColor: colors.border, gap: 2 }}>
                <Body style={{ fontFamily: fonts.sansSemi }}>{c.title}</Body>
                <Muted numberOfLines={1}>Layer {c.layer} · {c.hook}</Muted>
              </Pressable>
            ))
          )}
        </Card>
      ) : null}

      {state.onboarding.pointer && !q.trim() && (next || cont) ? (
        <FirstLessonPointer
          title={(cont ?? next)!.title}
          onStart={() => {
            dismissPointer();
            router.push(`/concept/${(cont ?? next)!.id}` as never);
          }}
          onDismiss={dismissPointer}
        />
      ) : null}

      {nudge && state.settings.monty && !q.trim() && !state.onboarding.pointer ? <MontySays mood={mood} avatar={false}>{nudge}</MontySays> : null}

      {didToday && !q.trim() ? <DoneToday t={today} goal={state.settings.goal} monty={state.settings.monty} onOpen={(h) => router.push(h as never)} /> : null}

      <Card tone={colors.accent}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Label color={colors.accent}>{didToday ? 'Next session' : "Today's session"}</Label>
          <Muted>~{state.settings.goal} min</Muted>
        </View>
        {rows.length ? rows : (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
            {state.settings.monty ? <Monty size={44} mood="sleepy" /> : null}
            <Muted style={{ flex: 1 }}>All caught up. Open the Atlas to pick something new.</Muted>
          </View>
        )}
        <Button label={didToday ? 'Start next session →' : 'Start session →'} onPress={() => {
          dismissPointer();
          router.push(startHref as never);
        }} />
      </Card>

      {!q.trim() && state.onboarding.introDone ? <PathCard onOpen={(h) => router.push(h as never)} /> : null}

      {fading.length ? (
        <Card>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Label color={colors.warn}>Fading</Label>
            <Pressable accessibilityRole="button" onPress={() => router.push('/atlas')}>
              <Muted style={{ color: colors.accent }}>See on Atlas →</Muted>
            </Pressable>
          </View>
          {fading.map((c) => {
            const s = strength(state.concepts[c.id]?.memory, now);
            return (
              <Pressable key={c.id} accessibilityRole="button" onPress={() => router.push(`/concept/${c.id}`)} style={{ gap: 6 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Body style={{ fontSize: 14 }}>{c.title}</Body>
                  <Mono style={{ fontSize: 12, color: colors.warn }}>{Math.round(s * 100)}%</Mono>
                </View>
                <Bar value={s} color={colors.warn} />
              </Pressable>
            );
          })}
          <Muted>Memory strength drops over time. Reviewing brings these back up.</Muted>
        </Card>
      ) : null}

      {mapRows.length ? (
        <Pressable accessibilityRole="button" onPress={() => router.push('/atlas')}>
          <Card>
            <Label>Your map so far</Label>
            {mapRows.map(({ b, p }) => (
              <View key={b.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                <Body style={{ width: 96, fontSize: 13 }}>{b.title}</Body>
                <Bar value={p} color={colors.accent} height={6} />
                <Mono style={{ width: 40, textAlign: 'right', fontSize: 12, color: colors.muted }}>{Math.round(p * 100)}%</Mono>
              </View>
            ))}
          </Card>
        </Pressable>
      ) : null}

      <Pressable accessibilityRole="button" onPress={() => router.push(`/concept/${work.id}`)}>
        <Card style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <View style={{ flex: 1, gap: 4 }}>
            <Label>From your work</Label>
            <Body style={{ fontSize: 14 }}>{work.prompt}</Body>
          </View>
          <ChevronIcon color={colors.accent} />
        </Card>
      </Pressable>
    </Screen>
  );
}
