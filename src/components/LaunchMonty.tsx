import React, { useEffect, useState } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';
import { useProgress } from '../engine/progress.tsx';
import { colors, fonts } from '../theme/tokens.ts';
import { Monty } from './monty.tsx';

/**
 * A short Monty hello each time the app opens: he pops in, the wordmark fades up, then the whole
 * screen fades away into the app. About 1.5 seconds, shorter and without the pop if Reduce motion is on.
 * It waits for saved progress to load, so the app underneath is ready when it fades.
 */
export function LaunchMonty() {
  const { ready, state } = useProgress();
  const still = state.settings.reduceMotion;
  const [done, setDone] = useState(false);
  const [pop] = useState(() => new Animated.Value(0));
  const [word] = useState(() => new Animated.Value(0));
  const [fade] = useState(() => new Animated.Value(1));

  useEffect(() => {
    if (!ready) return;
    const out = Animated.timing(fade, { toValue: 0, duration: 320, easing: Easing.in(Easing.quad), useNativeDriver: true });
    const anim = still
      ? Animated.sequence([Animated.timing(word, { toValue: 1, duration: 1, useNativeDriver: true }), Animated.delay(650), out])
      : Animated.sequence([
          Animated.spring(pop, { toValue: 1, friction: 5, tension: 70, useNativeDriver: true }),
          Animated.timing(word, { toValue: 1, duration: 260, easing: Easing.out(Easing.cubic), useNativeDriver: true }),
          Animated.delay(650),
          out,
        ]);
    anim.start(({ finished }) => {
      if (finished) setDone(true);
    });
    return () => anim.stop();
  }, [ready, still, pop, word, fade]);

  if (done) return null;
  const scale = still ? 1 : pop.interpolate({ inputRange: [0, 1], outputRange: [0.4, 1] });
  return (
    <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill, { backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center', opacity: fade }]}>
      <Animated.View style={{ opacity: still ? 1 : pop, transform: [{ scale }] }}>
        {ready ? <Monty size={132} mood="cheer" /> : <View style={{ width: 132, height: 132 }} />}
      </Animated.View>
      <Animated.Text
        style={{
          marginTop: 18,
          fontFamily: fonts.monoBold,
          fontSize: 22,
          letterSpacing: 6,
          color: colors.accent,
          opacity: word,
          transform: [{ translateY: word.interpolate({ inputRange: [0, 1], outputRange: [8, 0] }) }],
        }}
      >
        MONTY
      </Animated.Text>
    </Animated.View>
  );
}
