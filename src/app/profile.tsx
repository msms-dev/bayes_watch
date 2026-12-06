import React, { useState } from 'react';
import { useRouter } from 'expo-router';
import { useProgress } from '../engine/progress.tsx';
import type { Profile } from '../engine/profile.ts';
import { Body, Button, H1, Kicker, Label, Muted, Screen } from '../components/ui.tsx';
import { GoalPicker, InterestPicker, LevelPicker, PathPreview, StartPicker } from '../components/profileQuestions.tsx';
import { MontySays } from '../components/monty.tsx';
import { colors } from '../theme/tokens.ts';

/** Build or edit your path: the same three questions as the walk-through, on one page. */
export default function ProfileScreen() {
  const router = useRouter();
  const { state, saveProfile } = useProgress();
  const editing = !!state.profile;
  const [draft, setDraft] = useState<Profile>(() => state.profile ?? { goal: 'curious', level: 'basics', interests: [], at: 0 });
  const final = (): Profile => ({ ...draft, interests: draft.interests.length ? draft.interests : ['everything'], at: Date.now() });
  return (
    <Screen
      footer={
        <Button
          label={editing ? 'Save my path' : 'Build my path →'}
          onPress={() => {
            saveProfile(final());
            router.back();
          }}
        />
      }
    >
      <Kicker>YOUR PATH</Kicker>
      <H1>{editing ? 'Edit your path' : 'Build your path'}</H1>
      <MontySays mood="curious" size={48}>
        Tell me where you want to get to, what you already know and what you’re into. I’ll skip what you’ve done and use examples you care about.
      </MontySays>
      <Label>where do you want to get to?</Label>
      <GoalPicker value={draft.goal} onChange={(goal) => setDraft((d) => ({ ...d, goal }))} />
            <StartPicker value={draft.start} onChange={(start, level) => setDraft((d) => ({ ...d, start, level }))} />
      <Label>what do you already know?</Label>
      <Body style={{ color: colors.inkSoft, fontSize: 14 }}>Areas you’re confident in come off your path. The Gym still checks them now and then.</Body>
      <LevelPicker value={draft.level} onChange={(level) => setDraft((d) => ({ ...d, level }))} />
      <Label>what are you into?</Label>
      <InterestPicker value={draft.interests} onChange={(interests) => setDraft((d) => ({ ...d, interests }))} />
      <PathPreview profile={final()} />
      <Muted>Your progress so far is kept. Changing your answers only changes what comes next.</Muted>
    </Screen>
  );
}
