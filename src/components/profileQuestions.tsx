import React from 'react';
import { Pressable, View } from 'react-native';
import { areas, goals, interests, startLevels, type AreaId, type AreaLevel, type GoalId, type InterestId, type Profile, type StartLevel } from '../engine/profile.ts';
import { pathFor } from '../engine/path.ts';
import { layerById } from '../content/index.ts';
import { colors, fonts, radius } from '../theme/tokens.ts';
import { Body, Muted, Segmented, Mono } from './ui.tsx';

/** A tappable option row: a radio for single choice, a tick box for multiple. */
export function OptionRow({ title, sub, on, multi, emphasis, onPress }: { title: string; sub?: string; on: boolean; multi?: boolean; emphasis?: boolean; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole={multi ? 'checkbox' : 'radio'}
      accessibilityState={{ checked: on }}
      onPress={onPress}
      style={{ flexDirection: 'row', gap: 12, alignItems: 'center', minHeight: 52, paddingVertical: 10, paddingHorizontal: 14, borderRadius: radius.sm, borderWidth: on ? 2 : 1, borderColor: on ? colors.accent : emphasis ? colors.borderStrong : colors.border, backgroundColor: on ? colors.learningFill : colors.surface }}
    >
      <View style={{ width: 20, height: 20, borderRadius: multi ? 5 : 10, borderWidth: 2, borderColor: on ? colors.accent : colors.borderStrong, alignItems: 'center', justifyContent: 'center', backgroundColor: on && multi ? colors.accent : 'transparent' }}>
        {on ? multi ? <Mono style={{ color: colors.onAccent, fontSize: 12, fontFamily: fonts.monoBold, lineHeight: 14 }}>✓</Mono> : <View style={{ width: 9, height: 9, borderRadius: 5, backgroundColor: colors.accent }} /> : null}
      </View>
      <View style={{ flex: 1 }}>
        <Body style={{ fontFamily: fonts.sansSemi, fontSize: 15, lineHeight: 20 }}>{title}</Body>
        {sub ? <Muted style={{ fontSize: 13, lineHeight: 17 }}>{sub}</Muted> : null}
      </View>
    </Pressable>
  );
}

export function GoalPicker({ value, onChange }: { value?: GoalId; onChange: (g: GoalId) => void }) {
  return (
    <View style={{ gap: 8 }}>
      {goals.map((g) => (
        <OptionRow key={g.id} title={g.title} sub={g.sub} emphasis={g.id === 'curious'} on={value === g.id} onPress={() => onChange(g.id)} />
      ))}
    </View>
  );
}

const levelOptions: { value: AreaLevel; label: string }[] = [
  { value: 'new', label: 'New' },
  { value: 'some', label: 'Some' },
  { value: 'confident', label: 'Confident' },
];

export function LevelPicker({ value, onChange }: { value: Profile['level']; onChange: (l: Profile['level']) => void }) {
  const basics = value === 'basics';
  const rated = basics ? {} : value;
  return (
    <View style={{ gap: 10 }}>
      <OptionRow title="Start from the basics" sub="I’m new to this. Begin at the very start." on={basics} onPress={() => onChange(basics ? {} : 'basics')} />
      <Muted style={{ textAlign: 'center' }}>or rate each area</Muted>
      {areas.map((a) => (
        <View key={a.id} style={{ gap: 6, opacity: basics ? 0.45 : 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'baseline', gap: 8 }}>
            <Body style={{ fontFamily: fonts.sansSemi, fontSize: 15 }}>{a.title}</Body>
            <Muted style={{ fontSize: 12, flex: 1 }}>{a.sub}</Muted>
          </View>
          <Segmented
            label={a.title}
            value={rated[a.id as AreaId] ?? 'new'}
            onChange={(lv) => onChange({ ...rated, [a.id]: lv })}
            options={levelOptions}
          />
        </View>
      ))}
    </View>
  );
}

export function InterestPicker({ value, onChange }: { value: InterestId[]; onChange: (v: InterestId[]) => void }) {
  const toggle = (id: InterestId) => {
    if (id === 'everything') return onChange(value.includes('everything') ? [] : ['everything']);
    const rest = value.filter((v) => v !== 'everything');
    onChange(rest.includes(id) ? rest.filter((v) => v !== id) : [...rest, id]);
  };
  return (
    <View style={{ gap: 8 }}>
      {interests.map((i) => (
        <OptionRow key={i.id} multi title={i.title} sub={i.id === 'everything' ? 'No preference. Mix it up.' : undefined} on={value.includes(i.id)} onPress={() => toggle(i.id)} />
      ))}
    </View>
  );
}

/** "Where are you starting from?": one tap that fills in the area ratings on the next question. */
export function StartPicker({ value, onChange }: { value?: StartLevel; onChange: (s: StartLevel, level: Profile['level']) => void }) {
  return (
    <View style={{ gap: 8 }}>
      <Body style={{ fontFamily: fonts.sansSemi, fontSize: 15 }}>And where are you starting from?</Body>
      <View accessibilityRole="radiogroup" accessibilityLabel="Where are you starting from?" style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {startLevels.map((s) => {
          const on = value === s.id;
          return (
            <Pressable
              key={s.id}
              accessibilityRole="radio"
              accessibilityState={{ checked: on }}
              onPress={() => onChange(s.id, s.level)}
              style={{ flexBasis: '47%', flexGrow: 1, minHeight: 44, alignItems: 'center', justifyContent: 'center', borderRadius: radius.sm, borderWidth: 1, borderColor: on ? colors.accent : colors.border, backgroundColor: on ? colors.accent : colors.bg }}
            >
              <Body style={{ fontSize: 14, fontFamily: fonts.sansMedium, color: on ? colors.onAccent : colors.inkSoft }}>{s.title}</Body>
            </Pressable>
          );
        })}
      </View>
      <Muted style={{ fontSize: 13 }}>This fills in the next question for you. You can fine-tune each area there.</Muted>
    </View>
  );
}

/** What the answers add up to: shown at the end of the walk-through and after editing. */
export function PathPreview({ profile }: { profile: Profile }) {
  const path = pathFor(profile);
  const goal = goals.find((g) => g.id === profile.goal)!;
  const sections = Array.from(new Set(path.map((c) => c.layer)));
  return (
    <View style={{ gap: 10, padding: 16, borderRadius: 14, borderWidth: 1, borderColor: colors.accent, backgroundColor: colors.surface }}>
      <Mono style={{ fontSize: 12, color: colors.accent, letterSpacing: 0.8 }}>YOUR PATH</Mono>
      <Body style={{ fontFamily: fonts.sansSemi, fontSize: 20, lineHeight: 26 }}>{goal.title}</Body>
      <View style={{ flexDirection: 'row', gap: 16 }}>
        <View>
          <Mono style={{ fontSize: 26, lineHeight: 34, color: colors.accent, fontFamily: fonts.monoBold }}>{path.length}</Mono>
          <Muted>concepts</Muted>
        </View>
        <View>
          <Mono style={{ fontSize: 26, lineHeight: 34, color: colors.accent, fontFamily: fonts.monoBold }}>{sections.length}</Mono>
          <Muted>milestones</Muted>
        </View>
      </View>
      {sections[0] ? <Body style={{ fontSize: 14 }}>First milestone: <Body style={{ fontFamily: fonts.sansSemi, fontSize: 14 }}>{layerById[sections[0]]?.title}</Body></Body> : null}
      <Muted>The Atlas still shows everything, so you can wander off the path whenever you like.</Muted>
    </View>
  );
}
