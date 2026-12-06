import React, { useEffect, useState } from 'react';
import { Animated, Easing, Pressable, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { useProgress } from '../engine/progress.tsx';
import type { StepId } from '../engine/types.ts';
import { colors, fonts } from '../theme/tokens.ts';
import { Body, Mono, Muted } from './ui.tsx';
import { MontySays } from './monty.tsx';

/** One-line explanations shown the first time someone reaches each step. */
const stepTips: Record<StepId, string> = {
  watch: 'Start here: a short video. Watch Monty work through a real example, then Unpack it explains the idea and the next steps let you try it yourself.',
  see: 'Now the idea unpacked: a picture, the idea in plain words, and how it works. Tap More detail to go deeper, or tap any part of a formula to see what it means.',
  try: 'Follow one worked example, then try it yourself with small numbers. A wrong answer gets a hint, and "Show me" reveals the working.',
  play: 'Drag the sliders. The formula, the graph and the explanation all update, so you can see what each part does.',
  prove: 'Why it works, starting with numbers before any symbols. Take it slowly. It’s the step that makes the rest stick.',
  lock: 'A quick check of what you remember. How easy it felt decides when the Gym brings this concept back, just before you’d forget it.',
};

export function StepTip({ step }: { step: StepId }) {
  const { state, seeTip } = useProgress();
  if (state.onboarding.tips.includes(step)) return null;
  const gotIt = (
    <Pressable accessibilityRole="button" accessibilityLabel="Got it, hide tip" onPress={() => seeTip(step)} style={{ minHeight: 32, minWidth: 44, alignItems: 'flex-end' }}>
      <Muted style={{ color: colors.accent, fontFamily: fonts.sansSemi }}>Got it</Muted>
    </Pressable>
  );
  if (state.settings.monty) return <MontySays mood={step === 'prove' ? 'thinking' : 'curious'} action={gotIt}>{stepTips[step]}</MontySays>;
  return (
    <View style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start', padding: 12, borderRadius: 10, borderWidth: 1, borderColor: colors.accent, backgroundColor: colors.bg }}>
      <Mono style={{ fontSize: 12, color: colors.accent, fontFamily: fonts.sansSemi, letterSpacing: 0.8, marginTop: 2 }}>TIP</Mono>
      <Body style={{ flex: 1, fontSize: 14 }}>{stepTips[step]}</Body>
      {gotIt}
    </View>
  );
}

/** "Try your first lesson now", with a gently bobbing arrow pointing at the session below. */
export function FirstLessonPointer({ title, onStart, onDismiss }: { title: string; onStart: () => void; onDismiss: () => void }) {
  const { state } = useProgress();
  const still = state.settings.reduceMotion;
  const [bob] = useState(() => new Animated.Value(0));
  const [appear] = useState(() => new Animated.Value(still ? 1 : 0));
  useEffect(() => {
    if (still) return;
    Animated.timing(appear, { toValue: 1, duration: 500, delay: 250, easing: Easing.out(Easing.cubic), useNativeDriver: true }).start();
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(bob, { toValue: 1, duration: 650, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        Animated.timing(bob, { toValue: 0, duration: 650, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [bob, appear, still]);
  return (
    <Animated.View style={{ opacity: appear, transform: [{ translateY: appear.interpolate({ inputRange: [0, 1], outputRange: [8, 0] }) }], gap: 6 }}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Try your first lesson now: ${title}`}
        onPress={onStart}
        style={{ flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 4, paddingVertical: 2 }}
      >
        <View style={{ flex: 1, gap: 2 }}>
          <Mono style={{ fontSize: 12, color: colors.accent, fontFamily: fonts.sansSemi, letterSpacing: 0.8 }}>TRY YOUR FIRST LESSON NOW</Mono>
          <Body style={{ fontSize: 14, color: colors.inkSoft }}>Start with {title}. It takes about 10 minutes.</Body>
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel="Dismiss" onPress={onDismiss} hitSlop={10} style={{ minWidth: 28, minHeight: 28, alignItems: 'center', justifyContent: 'center' }}>
          <Mono style={{ fontSize: 16, color: colors.muted }}>×</Mono>
        </Pressable>
      </Pressable>
      <Animated.View style={{ alignItems: 'center', transform: [{ translateY: bob.interpolate({ inputRange: [0, 1], outputRange: [0, 6] }) }] }}>
        <Svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke={colors.accent} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
          <Path d="M12 4v15M6 13l6 6 6-6" />
        </Svg>
      </Animated.View>
    </Animated.View>
  );
}
