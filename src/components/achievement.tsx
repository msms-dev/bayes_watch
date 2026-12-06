import React, { useEffect, useState } from 'react';
import { Animated, Easing, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';
import * as Haptics from 'expo-haptics';
import { colors, fonts } from '../theme/tokens.ts';
import { Body, Mono } from './ui.tsx';
import { useProgress } from '../engine/progress.tsx';
import { Monty, type MontyMood } from './monty.tsx';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedPath = Animated.createAnimatedComponent(Path);

const R = 20;
const RING = 2 * Math.PI * R;
const TICK = 22; // approximate length of the check-mark path

/**
 * A quiet "well done": a ring draws itself closed, then a check mark is inked in,
 * and the text fades up. One soft haptic. No confetti.
 */
export function Achievement({ title, detail, stats, tone = colors.good, monty }: { title: string; detail?: string; stats?: { label: string; value: string }[]; tone?: string; monty?: MontyMood }) {
  const { state } = useProgress();
  const still = state.settings.reduceMotion;
  const [ring] = useState(() => new Animated.Value(still ? 1 : 0));
  const [tick] = useState(() => new Animated.Value(still ? 1 : 0));
  const [text] = useState(() => new Animated.Value(still ? 1 : 0));

  useEffect(() => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
    if (still) return;
    Animated.sequence([
      Animated.timing(ring, { toValue: 1, duration: 650, easing: Easing.out(Easing.cubic), useNativeDriver: false }),
      Animated.parallel([
        Animated.timing(tick, { toValue: 1, duration: 280, easing: Easing.out(Easing.quad), useNativeDriver: false }),
        Animated.timing(text, { toValue: 1, duration: 420, easing: Easing.out(Easing.quad), useNativeDriver: false }),
      ]),
    ]).start();
  }, [ring, tick, text, still]);

  const translate = text.interpolate({ inputRange: [0, 1], outputRange: [6, 0] });

  return (
    <View
      accessibilityRole="summary"
      accessibilityLabel={`${title}. ${detail ?? ''}`}
      style={{ flexDirection: 'row', gap: 14, alignItems: 'center', padding: 14, borderRadius: 12, borderWidth: 1, borderColor: tone, backgroundColor: colors.bg }}
    >
      <Svg width={48} height={48} viewBox="0 0 48 48">
        <Circle cx={24} cy={24} r={R} stroke={colors.border} strokeWidth={2} fill="none" />
        <AnimatedCircle
          cx={24}
          cy={24}
          r={R}
          stroke={tone}
          strokeWidth={2.5}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${RING} ${RING}`}
          strokeDashoffset={ring.interpolate({ inputRange: [0, 1], outputRange: [RING, 0] })}
          transform="rotate(-90 24 24)"
        />
        <AnimatedPath
          d="M16 24.5l5.5 5.5L32.5 18.5"
          stroke={tone}
          strokeWidth={2.8}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={`${TICK} ${TICK}`}
          strokeDashoffset={tick.interpolate({ inputRange: [0, 1], outputRange: [TICK, 0] })}
          strokeOpacity={tick.interpolate({ inputRange: [0, 0.05, 1], outputRange: [0, 1, 1] })}
        />
      </Svg>
      <Animated.View style={{ flex: 1, gap: 4, opacity: text, transform: [{ translateY: translate }] }}>
        <Mono style={{ fontSize: 12, color: tone, letterSpacing: 0.8, fontFamily: fonts.sansSemi }}>{title.toUpperCase()}</Mono>
        {detail ? <Body style={{ fontSize: 14 }}>{detail}</Body> : null}
        {stats?.length ? (
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 14, marginTop: 2 }}>
            {stats.map((s) => (
              <Mono key={s.label} style={{ fontSize: 12, color: colors.muted }}>
                {s.label} <Mono style={{ fontSize: 12, color: colors.ink }}>{s.value}</Mono>
              </Mono>
            ))}
          </View>
        ) : null}
      </Animated.View>
      {monty && state.settings.monty ? <Monty size={52} mood={monty} /> : null}
    </View>
  );
}
