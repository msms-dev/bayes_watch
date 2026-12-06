import React, { useEffect, useRef, useState } from 'react';
import { Animated, Easing, Pressable, ScrollView, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import Svg, { Circle, Line, Path, Rect, Text as SvgText } from 'react-native-svg';
import { useProgress } from '../engine/progress.tsx';
import { totalConcepts } from '../content/index.ts';
import { applyReminder, reminderTimes } from '../engine/reminders.ts';
import { Body, Button, H1, Kicker, Label, Mono, Muted, Segmented, GridPaper } from '../components/ui.tsx';
import { colors, fonts, roleColor } from '../theme/tokens.ts';
import { Monty, MontySays } from '../components/monty.tsx';
import { GoalPicker, InterestPicker, LevelPicker, PathPreview, StartPicker } from '../components/profileQuestions.tsx';
import type { Profile } from '../engine/profile.ts';

const steps = [
  { name: 'Watch it', sub: 'a short video with Monty, where there is one', color: colors.gradient },
  { name: 'Unpack it', sub: 'a picture, and the idea in plain words', color: colors.accent },
  { name: 'Try it', sub: 'follow one example, then try your own', color: roleColor.param },
  { name: 'Play with it', sub: 'move the numbers, watch the graph', color: roleColor.hyper },
  { name: 'Prove it', sub: 'why it works, numbers first', color: roleColor.gradient },
  { name: 'Lock it in', sub: 'a quick check, then reviews over time', color: colors.good },
];

/** Rows that slide in one after another. */
function Ladder({ active, still }: { active: boolean; still: boolean }) {
  const [anims] = useState(() => steps.map(() => new Animated.Value(still ? 1 : 0)));
  useEffect(() => {
    if (!active || still) return;
    Animated.stagger(
      140,
      anims.map((a) => Animated.timing(a, { toValue: 1, duration: 380, easing: Easing.out(Easing.cubic), useNativeDriver: true })),
    ).start();
  }, [active, still, anims]);
  return (
    <View style={{ gap: 6 }}>
      {steps.map((st, i) => (
        <Animated.View
          key={st.name}
          style={{
            opacity: anims[i],
            transform: [{ translateX: anims[i].interpolate({ inputRange: [0, 1], outputRange: [24, 0] }) }],
            flexDirection: 'row',
            alignItems: 'center',
            gap: 12,
            paddingVertical: 7,
            paddingHorizontal: 12,
            borderRadius: 10,
            borderWidth: 1,
            borderColor: colors.border,
            backgroundColor: colors.surface,
          }}
        >
          <View style={{ width: 28, height: 28, borderRadius: 14, borderWidth: 1.5, borderColor: st.color, alignItems: 'center', justifyContent: 'center' }}>
            <Mono style={{ fontSize: 12, color: st.color, fontFamily: fonts.monoBold }}>{i + 1}</Mono>
          </View>
          <View style={{ flex: 1 }}>
            <Body style={{ fontFamily: fonts.sansSemi, lineHeight: 21 }}>{st.name}</Body>
            <Muted style={{ fontSize: 13, lineHeight: 17 }}>{st.sub}</Muted>
          </View>
        </Animated.View>
      ))}
    </View>
  );
}

/** Forgetting curve with reviews that bump memory back up. */
function MemoryCurve() {
  const pts: string[] = [];
  const reviews = [0, 60, 150, 270];
  for (let x = 0; x <= 320; x += 4) {
    const last = Math.max(...reviews.filter((r) => r <= x));
    const k = reviews.indexOf(last);
    const stab = 40 * (k + 1) ** 1.4;
    const y = 20 + 110 * (1 - Math.exp(-(x - last) / stab));
    pts.push(`${x === 0 ? 'M' : 'L'}${x + 6} ${y.toFixed(1)}`);
  }
  return (
    <Svg width="100%" height={170} viewBox="0 0 332 160">
      <Line x1={6} x2={326} y1={130} y2={130} stroke={colors.border} />
      <Path d={pts.join(' ')} stroke={colors.accent} strokeWidth={2.5} fill="none" />
      {reviews.slice(1).map((r) => (
        <Circle key={r} cx={r + 6} cy={20} r={5} fill={colors.good} />
      ))}
      <Rect x={6} y={128} width={320} height={2} fill={colors.border} />
      <SvgText x={10} y={148} fill={colors.muted} fontSize={10} fontFamily={fonts.mono}>memory fades…</SvgText>
      <SvgText x={326} y={148} fill={colors.muted} fontSize={10} fontFamily={fonts.mono} textAnchor="end">time →</SvgText>
      <SvgText x={156} y={12} fill={colors.good} fontSize={10} fontFamily={fonts.mono} textAnchor="middle">● review: back to full, and it fades slower</SvgText>
    </Svg>
  );
}

/** A tiny map of connected nodes plus a case-file card. */
function MapAndCases() {
  const nodes: [number, number, string][] = [
    [40, 40, colors.good], [90, 25, colors.good], [80, 80, colors.accent], [150, 55, roleColor.hyper], [200, 30, colors.border], [210, 90, colors.border], [270, 60, colors.border],
  ];
  const edges = [[0, 2], [1, 2], [2, 3], [3, 4], [3, 5], [5, 6], [4, 6]];
  return (
    <View style={{ gap: 12 }}>
      <Svg width="100%" height={120} viewBox="0 0 310 120">
        {edges.map(([a, b]) => (
          <Line key={`${a}${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} stroke={colors.borderStrong} strokeWidth={1.5} />
        ))}
        {nodes.map(([x, y, c], i) => (
          <Circle key={i} cx={x} cy={y} r={9} fill={colors.bg} stroke={c} strokeWidth={2.5} />
        ))}
      </Svg>
      <View style={{ padding: 12, borderRadius: 10, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface, gap: 4 }}>
        <Mono style={{ fontSize: 11, color: colors.accent }}>CASE FILE</Mono>
        <Body style={{ fontFamily: fonts.sansSemi }}>Did a hit show bring in subscribers?</Body>
        <Muted>Real decisions, step by step, using what you’ve learned.</Muted>
      </View>
    </View>
  );
}

/** Page 0: Monty says hello, big, before the tour starts. */
function Hello({ active, still }: { active: boolean; still: boolean }) {
  const { width, height } = useWindowDimensions();
  const [pop] = useState(() => new Animated.Value(still ? 1 : 0));
  const [words] = useState(() => new Animated.Value(still ? 1 : 0));
  useEffect(() => {
    if (!active || still) return;
    pop.setValue(0);
    words.setValue(0);
    Animated.sequence([
      Animated.spring(pop, { toValue: 1, friction: 5, tension: 60, useNativeDriver: true }),
      Animated.timing(words, { toValue: 1, duration: 420, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
    ]).start();
  }, [active, still, pop, words]);
  const rise = (v: Animated.Value) => ({ opacity: v, transform: [{ translateY: v.interpolate({ inputRange: [0, 1], outputRange: [14, 0] }) }] });
  return (
    <View style={{ width, minHeight: height - 260, paddingHorizontal: 28, alignItems: 'center', justifyContent: 'center', gap: 18 }}>
      <Animated.View style={{ opacity: pop, transform: [{ scale: pop.interpolate({ inputRange: [0, 1], outputRange: [0.4, 1] }) }] }}>
        <Monty size={190} mood="cheer" />
      </Animated.View>
      <Animated.View style={[{ alignItems: 'center', gap: 12 }, rise(words)]}>
        <H1 style={{ fontSize: 34, textAlign: 'center' }}>Hi, I’m Monty</H1>
        <Body style={{ color: colors.inkSoft, textAlign: 'center', fontSize: 18, lineHeight: 26 }}>
          I’ll help you learn data science and AI properly, a few minutes at a time.
        </Body>
        <Muted style={{ textAlign: 'center' }}>Here’s a quick tour. It takes under a minute.</Muted>
      </Animated.View>
    </View>
  );
}

export default function Welcome() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const { state, updateSettings, finishIntro, saveProfile } = useProgress();
  const [page, setPage] = useState(0);
  const scroller = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const st = state.settings;
  // The answers so far. Unanswered questions fall back to "just curious" and "a bit of everything".
  const [draft, setDraft] = useState<Profile>(() => state.profile ?? { goal: 'curious', level: 'basics', interests: [], at: 0 });
  const [goalChosen, setGoalChosen] = useState(!!state.profile);
  const finalProfile = (): Profile => ({ ...draft, interests: draft.interests.length ? draft.interests : ['everything'], at: Date.now() });

  // Pages: 0 hello · 1–3 the tour · 4–7 about you · 8 setup · 9 your path.
  const pages = 10;
  const parts = [
    { name: 'Tour', from: 1, to: 3 },
    { name: 'About you', from: 4, to: 7 },
    { name: 'Set up', from: 8, to: 9 },
  ];
  const part = parts.find((pt) => page >= pt.from && page <= pt.to);

  const go = (p: number) => {
    if (page === 7 && p === 8) saveProfile(finalProfile());
    scroller.current?.scrollTo({ x: p * width, animated: true });
    setPage(p);
  };
  const finish = (save: boolean) => {
    if (save) saveProfile(finalProfile());
    finishIntro();
    router.replace('/');
  };

  const pageScroll = (children: React.ReactNode) => (
    <ScrollView style={{ width }} contentContainerStyle={{ paddingHorizontal: 20, gap: 16, paddingTop: 8, paddingBottom: 24 }}>
      {children}
    </ScrollView>
  );
  const slide = (kicker: string, title: string, body: string, visual: React.ReactNode, inner = false) => (
    <View style={inner ? { gap: 16 } : { width, paddingHorizontal: 20, gap: 16, paddingTop: 8 }}>
      <Kicker>{kicker}</Kicker>
      <H1>{title}</H1>
      <Body style={{ color: colors.inkSoft }}>{body}</Body>
      {visual}
    </View>
  );
  const label = page === 0 ? 'Hi Monty →' : page === 4 ? 'Let’s do it →' : page === 7 ? 'Build my path →' : page < pages - 1 ? 'Next' : 'Start learning →';

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.bg }}>
      <GridPaper />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, height: 48 }}>
        {page > 0 ? (
          <Pressable accessibilityRole="button" accessibilityLabel="Back" onPress={() => go(page - 1)} style={{ minHeight: 44, minWidth: 44, justifyContent: 'center' }}>
            <Mono style={{ fontSize: 13, color: colors.muted }}>‹ Back</Mono>
          </Pressable>
        ) : <View />}
        {page < 8 ? (
          <Pressable accessibilityRole="button" onPress={() => finish(goalChosen)} style={{ minHeight: 44, justifyContent: 'center', paddingLeft: 16 }}>
            <Mono style={{ fontSize: 13, color: colors.muted }}>Skip</Mono>
          </Pressable>
        ) : null}
      </View>
      {/* Progress: three parts, so it's clear how much is left. */}
      {page > 0 ? (
        <View style={{ paddingHorizontal: 20, paddingBottom: 8, gap: 6 }} accessibilityLabel={`${part?.name}, page ${page} of ${pages - 1}`}>
          <View style={{ flexDirection: 'row', gap: 6 }}>
            {parts.map((pt) => {
              const f = page > pt.to ? 1 : page < pt.from ? 0 : (page - pt.from + 1) / (pt.to - pt.from + 1);
              return (
                <View key={pt.name} style={{ flex: pt.to - pt.from + 1, gap: 4 }}>
                  <View style={{ height: 5, borderRadius: 3, backgroundColor: colors.border, overflow: 'hidden' }}>
                    <View style={{ width: `${f * 100}%`, height: 5, backgroundColor: colors.accent }} />
                  </View>
                  <Mono style={{ fontSize: 10, letterSpacing: 0.6, color: part?.name === pt.name ? colors.accent : colors.muted }}>{pt.name.toUpperCase()}</Mono>
                </View>
              );
            })}
          </View>
        </View>
      ) : null}
      <ScrollView
        ref={scroller}
        horizontal
        pagingEnabled
        scrollEnabled={false}
        showsHorizontalScrollIndicator={false}
        style={{ flex: 1 }}
      >
        <Hello active={page === 0} still={st.reduceMotion} />
        {pageScroll(
          slide(
            'THE TOUR · HOW IT WORKS',
            'Six steps to really understand',
            'Every concept, from the average to AI models, follows the same steps: a short video, the idea unpacked, then hands-on practice. Go as deep as you like.',
            <Ladder active={page === 1} still={st.reduceMotion} />,
            true,
          ),
        )}
        {slide(
          'THE TOUR · THE GYM',
          'Remember it, not just learn it',
          'Memory fades. The Gym brings each concept back just before you’d forget it, and every review makes it stick for longer. A few minutes a day is enough.',
          <View style={{ gap: 12 }}>
            <MemoryCurve />
            <MontySays mood="thinking" size={40}>I’ll keep an eye on what you’re forgetting, and bring it back at the right time.</MontySays>
          </View>,
        )}
        {slide(
          'THE TOUR · ATLAS AND CASES',
          'A map of everything, and real stories',
          `The Atlas shows all ${totalConcepts} concepts and how they connect, coloured by how well you know them. Case files use them to make real decisions, step by step.`,
          <MapAndCases />,
        )}
        {pageScroll(
          <>
            <Kicker>ABOUT YOU</Kicker>
            <H1>Tell me a bit about you</H1>
            <MontySays mood="curious" size={56}>Three quick questions, so I can build a path that fits you.</MontySays>
            {[
              ['Where you want to get to', 'so your path leads somewhere useful.'],
              ['What you already know', 'so I skip it, and don’t make you sit through the basics twice.'],
              ['What you’re into', 'so the case files and examples are about things you care about.'],
            ].map(([a, b]) => (
              <View key={a} style={{ flexDirection: 'row', gap: 10 }}>
                <Mono style={{ color: colors.accent, fontFamily: fonts.monoBold }}>→</Mono>
                <Body style={{ flex: 1 }}><Body style={{ fontFamily: fonts.sansSemi }}>{a}</Body>, {b}</Body>
              </View>
            ))}
            <Muted>It takes about a minute, stays on your phone, and you can change it any time in Me.</Muted>
          </>,
        )}
        {pageScroll(
          <>
            <Kicker>ABOUT YOU · 1 OF 3</Kicker>
            <H1>Where do you want to get to?</H1>
            <GoalPicker value={goalChosen ? draft.goal : undefined} onChange={(goal) => { setDraft((d) => ({ ...d, goal })); setGoalChosen(true); }} />
            <StartPicker value={draft.start} onChange={(start, level) => setDraft((d) => ({ ...d, start, level }))} />
          </>,
        )}
        {pageScroll(
          <>
            <Kicker>ABOUT YOU · 2 OF 3</Kicker>
            <H1>What do you already know?</H1>
            <Body style={{ color: colors.inkSoft }}>Areas you’re confident in come off your path. The Gym still checks them now and then, so any gaps show up.</Body>
            <LevelPicker value={draft.level} onChange={(level) => setDraft((d) => ({ ...d, level }))} />
          </>,
        )}
        {pageScroll(
          <>
            <Kicker>ABOUT YOU · 3 OF 3</Kicker>
            <H1>What are you into?</H1>
            <Body style={{ color: colors.inkSoft }}>Pick any. Case files about these come first.</Body>
            <InterestPicker value={draft.interests} onChange={(interests) => setDraft((d) => ({ ...d, interests }))} />
          </>,
        )}
        {pageScroll(
          <>
            <Kicker>SET UP</Kicker>
            <H1>A quick setup</H1>
            <Body style={{ color: colors.inkSoft }}>You can change any of this later in Me.</Body>
            <Label>daily goal</Label>
            <MontySays mood={st.goal >= 30 ? 'cheer' : st.goal >= 20 ? 'proud' : 'happy'} size={40}>
              {st.goal >= 30 ? 'Thirty minutes. Ambitious, I like it.' : st.goal >= 20 ? 'Twenty minutes a day adds up fast.' : st.goal >= 15 ? 'Fifteen minutes is a good, steady pace.' : 'Ten minutes is plenty to start. Little and often wins.'}
            </MontySays>
            <Segmented
              label="Daily goal"
              value={st.goal}
              onChange={(goal) => updateSettings({ goal })}
              options={[10, 15, 20, 30].map((m) => ({ value: m as 10 | 15 | 20 | 30, label: `${m} min` }))}
            />
            <Label>start each concept at</Label>
            <Segmented
              label="Start each concept at"
              value={st.startAt}
              onChange={(startAt) => updateSettings({ startAt })}
              options={[
                { value: 'see', label: 'The beginning' },
                { value: 'try', label: 'Try it' },
              ]}
            />
            <Muted>The beginning means Watch it (where there's a video), then Unpack it. "Try it" skips straight to the worked example, if you prefer learning by doing.</Muted>
            <Label>daily reminder</Label>
            <Segmented
              label="Daily reminder"
              value={st.reminder}
              onChange={(reminder) => {
                updateSettings({ reminder });
                applyReminder(reminder).then((ok) => {
                  if (!ok) updateSettings({ reminder: 'off' });
                });
              }}
              options={reminderTimes.map((tm) => ({ value: tm as string, label: tm === 'off' ? 'Off' : tm }))}
            />
          </>,
        )}
        {pageScroll(
          <>
            <Kicker>ALL SET</Kicker>
            <H1>Your path is ready</H1>
            <MontySays mood="proud" size={56}>Here’s where we’re heading. I’ll show you the next step on Home each day.</MontySays>
            <PathPreview profile={finalProfile()} />
          </>,
        )}
      </ScrollView>
      <View style={{ paddingHorizontal: 20, paddingBottom: 12, paddingTop: 8 }}>
        <Button label={label} onPress={() => (page < pages - 1 ? go(page + 1) : finish(true))} />
      </View>
    </SafeAreaView>
  );
}
