import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, AppState, Pressable, View, useWindowDimensions } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { useEvent, useEventListener } from 'expo';
import { useVideoPlayer, VideoView } from 'expo-video';
import { useProgress } from '../../../engine/progress.tsx';
import { Body, Muted } from '../../../components/ui.tsx';
import { NextButton, NotFound, StepScreen, useConceptParam } from '../../../components/conceptCommon.tsx';
import { videoSeconds, videoUrl } from '../../../content/videos.ts';
import { colors, fonts } from '../../../theme/tokens.ts';

export default function WatchIt() {
  const c = useConceptParam();
  if (!c) return <NotFound />;
  return <Watch id={c.id} />;
}

function Watch({ id }: { id: string }) {
  const c = useConceptParam()!;
  const { completeStep } = useProgress();
  const { width, height } = useWindowDimensions();
  const [ended, setEnded] = useState(false);
  const [retry, setRetry] = useState(0);
  const player = useVideoPlayer(`${videoUrl(id)}${retry ? `&r=${retry}` : ''}`, (p) => {
    p.loop = false;
  });
  const { status } = useEvent(player, 'statusChange', { status: player.status });
  // Pause when you leave the page (moving on to the next step, going back or switching tab) and when the app goes to the background.
  useFocusEffect(
    useCallback(() => () => {
      try {
        player.pause();
      } catch {
        // The player may already be released if the page closed.
      }
    }, [player]),
  );
  useEffect(() => {
    const sub = AppState.addEventListener('change', (s) => {
      if (s !== 'active') {
        try {
          player.pause();
        } catch {
          // Already released.
        }
      }
    });
    return () => sub.remove();
  }, [player]);
  useEventListener(player, 'playToEnd', () => {
    setEnded(true);
    completeStep(id, 'watch');
  });
  // Vertical 9:16 video, sized to fit the screen with room for the header and button.
  const w = Math.min(width - 32, ((height - 300) * 9) / 16, 440);
  const secs = videoSeconds[id] ?? 0;

  return (
    <StepScreen concept={c} step="watch" title={c.title} intro={`A ${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')} video with Monty.`} footer={<NextButton concept={c} step="watch" onPress={() => completeStep(id, 'watch')} />}>
      <View style={{ alignItems: 'center' }}>
        <View style={{ width: w, aspectRatio: 9 / 16, borderRadius: 18, overflow: 'hidden', backgroundColor: colors.surfaceInset, borderWidth: 1, borderColor: colors.border }}>
          <VideoView player={player} nativeControls contentFit="contain" fullscreenOptions={{ enable: true }} style={{ width: '100%', height: '100%' }} />
          {status === 'loading' || status === 'idle' ? (
            <View pointerEvents="none" style={{ position: 'absolute', inset: 0, alignItems: 'center', justifyContent: 'center' }}>
              <ActivityIndicator color={colors.accent} />
            </View>
          ) : null}
          {status === 'error' ? (
            <View style={{ position: 'absolute', inset: 0, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24, backgroundColor: colors.surfaceInset }}>
              <Body style={{ textAlign: 'center' }}>The video couldn't load. Check your connection.</Body>
              <Pressable accessibilityRole="button" onPress={() => setRetry((r) => r + 1)} style={{ minHeight: 44, paddingHorizontal: 18, justifyContent: 'center', borderRadius: 22, backgroundColor: colors.accent }}>
                <Body style={{ color: colors.onAccent, fontFamily: fonts.sansSemi }}>Try again</Body>
              </Pressable>
            </View>
          ) : null}
        </View>
      </View>
      {ended ? <Muted style={{ textAlign: 'center' }}>Nice. Now try it yourself.</Muted> : <Muted style={{ textAlign: 'center' }}>Sound on for the narration. Captions are built in.</Muted>}
    </StepScreen>
  );
}
