import React, { useEffect, useState } from 'react';
import { Animated, Easing, View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Circle, Ellipse } from 'react-native-svg';
import { useProgress } from '../engine/progress.tsx';
import { colors, pastel } from '../theme/tokens.ts';
import { Body } from './ui.tsx';

/**
 * Monty, the app's guide: a data point with a small satellite orbiting it.
 * His mood shows through his eyes and how fast the orbit turns, not through a face.
 */
export type MontyMood = 'happy' | 'thinking' | 'proud' | 'sleepy' | 'cheer' | 'curious';

const TILT = (-18 * Math.PI) / 180;
const ORBIT = { rx: 42, ry: 14 }; // in a 100 × 100 box, centred on the body
const BODY = { cx: 50, cy: 52, r: 26 };
const SAMPLES = 36;

/** Orbit period (ms) and eye shapes for each mood. Eye sizes are in the 100-unit box. */
const MOODS: Record<MontyMood, { period: number; eyes: [number, number]; lookX: number; lookY: number; bounce: boolean }> = {
  happy: { period: 5200, eyes: [11, 11], lookX: 0, lookY: 0, bounce: false },
  thinking: { period: 9000, eyes: [9, 9], lookX: 2.5, lookY: -4, bounce: false },
  proud: { period: 3600, eyes: [6, 6], lookX: 0, lookY: -1, bounce: false },
  sleepy: { period: 16000, eyes: [2.5, 2.5], lookX: 0, lookY: 2, bounce: false },
  cheer: { period: 1700, eyes: [12, 12], lookX: 0, lookY: -1, bounce: true },
  curious: { period: 6500, eyes: [11, 7.5], lookX: 1.5, lookY: -1, bounce: false },
};

/** Points around the tilted orbit, for driving the satellite with native animations. */
const path = Array.from({ length: SAMPLES + 1 }, (_, i) => {
  const a = (i / SAMPLES) * 2 * Math.PI;
  const lx = ORBIT.rx * Math.cos(a), ly = ORBIT.ry * Math.sin(a);
  return {
    t: i / SAMPLES,
    x: BODY.cx + lx * Math.cos(TILT) - ly * Math.sin(TILT),
    y: BODY.cy + lx * Math.sin(TILT) + ly * Math.cos(TILT),
    front: Math.sin(a) > 0 ? 1 : 0, // the lower half of the orbit passes in front of the body
  };
});

export function Monty({ size = 56, mood = 'happy', style, still: forceStill }: { size?: number; mood?: MontyMood; style?: StyleProp<ViewStyle>; still?: boolean }) {
  const { state } = useProgress();
  const still = forceStill || state.settings.reduceMotion;
  const m = MOODS[mood];
  const k = size / 100;
  const [orbit] = useState(() => new Animated.Value(0.15));
  const [blink] = useState(() => new Animated.Value(1));
  const [lift] = useState(() => new Animated.Value(0));
  const [breath] = useState(() => new Animated.Value(0));

  useEffect(() => {
    if (still) return;
    orbit.setValue(0.15);
    const spin = Animated.loop(Animated.timing(orbit, { toValue: 1.15, duration: m.period, easing: Easing.linear, useNativeDriver: true }));
    const blinking = Animated.loop(
      Animated.sequence([
        Animated.delay(mood === 'sleepy' ? 5000 : 2600 + Math.random() * 2200),
        Animated.timing(blink, { toValue: 0.12, duration: 70, useNativeDriver: true }),
        Animated.timing(blink, { toValue: 1, duration: 110, useNativeDriver: true }),
      ]),
    );
    const breathing = Animated.loop(
      Animated.sequence([
        Animated.timing(breath, { toValue: 1, duration: mood === 'sleepy' ? 2600 : 1600, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
        Animated.timing(breath, { toValue: 0, duration: mood === 'sleepy' ? 2600 : 1600, easing: Easing.inOut(Easing.sin), useNativeDriver: true }),
      ]),
    );
    const hop = m.bounce
      ? Animated.loop(
          Animated.sequence([
            Animated.timing(lift, { toValue: 1, duration: 260, easing: Easing.out(Easing.quad), useNativeDriver: true }),
            Animated.timing(lift, { toValue: 0, duration: 300, easing: Easing.bounce, useNativeDriver: true }),
            Animated.delay(700),
          ]),
        )
      : mood === 'proud'
        ? Animated.sequence([
            Animated.timing(lift, { toValue: 1, duration: 240, easing: Easing.out(Easing.quad), useNativeDriver: true }),
            Animated.spring(lift, { toValue: 0, friction: 4, useNativeDriver: true }),
          ])
        : null;
    spin.start();
    blinking.start();
    breathing.start();
    hop?.start();
    return () => {
      spin.stop();
      blinking.stop();
      breathing.stop();
      hop?.stop();
      lift.setValue(0);
    };
  }, [still, mood, m.period, m.bounce, orbit, blink, breath, lift]);

  // Satellite position along the orbit (wraps from 1 back to 0 via the extra 0.15 offset).
  const range = path.map((p) => p.t);
  const wrapped = orbit.interpolate({ inputRange: [0, 1, 1.0001, 2], outputRange: [0, 1, 0, 1] });
  const sx = wrapped.interpolate({ inputRange: range, outputRange: path.map((p) => (p.x - 5.5) * k) });
  const sy = wrapped.interpolate({ inputRange: range, outputRange: path.map((p) => (p.y - 5.5) * k) });
  const front = wrapped.interpolate({ inputRange: range, outputRange: path.map((p) => p.front) });
  const back = front.interpolate({ inputRange: [0, 1], outputRange: [1, 0] });
  const stillPos = path[Math.round(0.15 * SAMPLES)];

  const satellite = (opacity: Animated.AnimatedInterpolation<number> | number) => (
    <Animated.View
      pointerEvents="none"
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        width: 11 * k,
        height: 11 * k,
        borderRadius: 5.5 * k,
        backgroundColor: pastel.peach,
        opacity,
        transform: still ? [{ translateX: (stillPos.x - 5.5) * k }, { translateY: (stillPos.y - 5.5) * k }] : [{ translateX: sx }, { translateY: sy }],
      }}
    />
  );

  const eye = (i: 0 | 1) => {
    const h = m.eyes[i] * k, w = 5.6 * k;
    const cx = (BODY.cx + (i ? 6.5 : -6.5) + m.lookX) * k, cy = (BODY.cy - 2 + m.lookY) * k;
    return (
      <Animated.View
        key={i}
        pointerEvents="none"
        style={{ position: 'absolute', left: cx - w / 2, top: cy - h / 2, width: w, height: h, borderRadius: w / 2, backgroundColor: colors.ink, transform: [{ scaleY: still ? 1 : blink }] }}
      />
    );
  };

  return (
    <Animated.View
      accessible
      accessibilityRole="image"
      accessibilityLabel={`Monty, ${mood}`}
      style={[{ width: size, height: size }, style, { transform: [{ translateY: lift.interpolate({ inputRange: [0, 1], outputRange: [0, -6 * k] }) }] }]}
    >
      <Svg width={size} height={size} viewBox="0 0 100 100" style={{ position: 'absolute' }}>
        <Ellipse cx={BODY.cx} cy={BODY.cy} rx={ORBIT.rx} ry={ORBIT.ry} fill="none" stroke={pastel.lavender} strokeWidth={2.2} transform={`rotate(-18 ${BODY.cx} ${BODY.cy})`} />
      </Svg>
      {satellite(still ? (stillPos.front ? 0 : 1) : back)}
      <Animated.View style={{ position: 'absolute', width: size, height: size, transform: [{ scale: breath.interpolate({ inputRange: [0, 1], outputRange: [1, 1.03] }) }] }}>
        <Svg width={size} height={size} viewBox="0 0 100 100">
          <Circle cx={BODY.cx} cy={BODY.cy} r={BODY.r} fill={pastel.teal} />
        </Svg>
        {eye(0)}
        {eye(1)}
      </Animated.View>
      {satellite(still ? stillPos.front : front)}
    </Animated.View>
  );
}

/** Monty with a speech bubble: used for tips, hints and nudges. */
export function MontySays({ mood = 'happy', children, action, size = 44, avatar = true }: { mood?: MontyMood; children: React.ReactNode; action?: React.ReactNode; size?: number; avatar?: boolean }) {
  const { state } = useProgress();
  const show = state.settings.monty && avatar;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 8 }}>
      {show ? <Monty size={size} mood={mood} style={{ marginTop: 2 }} /> : null}
      <View style={{ flex: 1, flexDirection: 'row', gap: 10, alignItems: 'flex-start', padding: 12, borderRadius: 14, borderTopLeftRadius: show ? 4 : 14, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface }}>
        <View style={{ flex: 1 }}>{typeof children === 'string' ? <Body style={{ fontSize: 14 }}>{children}</Body> : children}</View>
        {action}
      </View>
    </View>
  );
}
