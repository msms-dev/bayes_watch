import { useRouter } from 'expo-router';
import React from 'react';
import { Alert, Platform, View } from 'react-native';
import { useProgress } from '../../engine/progress.tsx';
import { layerProgress, statusCounts } from '../../engine/selectors.ts';
import { recallAccuracy } from '../../engine/state.ts';
import { dayKey, msPerDay, streak } from '../../engine/srs.ts';
import { layers, totalConcepts } from '../../content/index.ts';
import { applyReminder, reminderTimes } from '../../engine/reminders.ts';
import { Bar, Body, Button, Card, H1, Kicker, Label, Mono, Muted, Screen, Segmented, Toggle } from '../../components/ui.tsx';
import { colors, fonts } from '../../theme/tokens.ts';
import { Monty } from '../../components/monty.tsx';

function Stat({ value, label, color }: { value: string; label: string; color: string }) {
  return (
    <Card style={{ flex: 1, padding: 12, gap: 4 }}>
      <Mono style={{ fontFamily: fonts.monoBold, fontSize: 22, lineHeight: 28, color }}>{value}</Mono>
      <Muted style={{ fontSize: 12, lineHeight: 16 }}>{label}</Muted>
    </Card>
  );
}

function SettingRow({ label, help, children }: { label: string; help?: string; children: React.ReactNode }) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, minHeight: 60, borderBottomWidth: 1, borderBottomColor: colors.border }}>
      <View style={{ flex: 1, gap: 2 }}>
        <Body style={{ fontSize: 14, fontFamily: fonts.sansMedium }}>{label}</Body>
        {help ? <Muted style={{ fontSize: 12 }}>{help}</Muted> : null}
      </View>
      {children}
    </View>
  );
}

export default function Me() {
  const { state, now, updateSettings, resetAll, replayIntro } = useProgress();
  const router = useRouter();
  const st = state.settings;
  const counts = statusCounts(state, now);
  const activeDays = new Set(Object.keys(state.activity).filter((k) => state.activity[k] > 0));
  const days = streak(activeDays, now);
  const acc = recallAccuracy(state, now);
  const mastered = counts.mastered + counts.fading;

  // Last 5 weeks, Monday-aligned.
  const today = new Date(now);
  const dow = (today.getDay() + 6) % 7; // Monday = 0
  const start = now - (dow + 28) * msPerDay;
  const cells = Array.from({ length: 35 }, (_, i) => {
    const t = start + i * msPerDay;
    const m = state.activity[dayKey(t)] ?? 0;
    return { t, m, future: t > now, today: dayKey(t) === dayKey(now) };
  });
  const shade = (m: number) => (m === 0 ? colors.gridLine : m < 8 ? '#B9DEDA' : m < 15 ? '#7DBFB8' : colors.accent);

  const confirmReset = () => {
    if (Platform.OS === 'web') {
      resetAll();
      return;
    }
    Alert.alert('Reset all progress?', 'This clears every concept, review and case on this phone. It cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Reset', style: 'destructive', onPress: resetAll },
    ]);
  };

  return (
    <Screen grid>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 12 }}>
        <View style={{ gap: 4 }}>
          <Kicker>PROGRESS & SETTINGS</Kicker>
          <H1>Me</H1>
        </View>
        {state.settings.monty ? <Monty size={64} mood={days >= 3 ? 'proud' : 'happy'} /> : null}
      </View>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Stat value={String(mastered)} label={`concepts mastered of ${totalConcepts}`} color={colors.good} />
        <Stat value={String(days)} label="day streak" color={colors.warn} />
        <Stat value={acc === null ? '–' : `${Math.round(acc * 100)}%`} label="recall accuracy, 30 days" color={colors.accent} />
      </View>

      <Card>
        <Label>all {totalConcepts} concepts</Label>
        <View style={{ flexDirection: 'row', height: 14, borderRadius: 4, overflow: 'hidden', gap: 2 }}>
          {counts.mastered ? <View style={{ flex: counts.mastered, backgroundColor: colors.good }} /> : null}
          {counts.learning ? <View style={{ flex: counts.learning, backgroundColor: colors.accent }} /> : null}
          {counts.fading ? <View style={{ flex: counts.fading, backgroundColor: colors.warn }} /> : null}
          <View style={{ flex: Math.max(counts.new, 1), backgroundColor: colors.border }} />
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
          <Mono style={{ fontSize: 12, color: colors.inkSoft }}><Mono style={{ fontSize: 12, color: colors.good }}>■</Mono> {counts.mastered} mastered</Mono>
          <Mono style={{ fontSize: 12, color: colors.inkSoft }}><Mono style={{ fontSize: 12, color: colors.accent }}>■</Mono> {counts.learning} learning</Mono>
          <Mono style={{ fontSize: 12, color: colors.inkSoft }}><Mono style={{ fontSize: 12, color: colors.warn }}>■</Mono> {counts.fading} fading</Mono>
          <Mono style={{ fontSize: 12, color: colors.inkSoft }}><Mono style={{ fontSize: 12, color: colors.muted }}>■</Mono> {counts.new} not started</Mono>
        </View>
      </Card>

      <Card>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <Label>last 5 weeks</Label>
          <Mono style={{ fontSize: 11, color: colors.muted }}>minutes a day</Mono>
        </View>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
            <Mono key={i} style={{ flex: 1, textAlign: 'center', fontSize: 10, color: colors.muted }}>
              {d}
            </Mono>
          ))}
        </View>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
          {cells.map((c) => (
            <View key={c.t} style={{ width: `${100 / 7}%`, padding: 3 }}>
              <View
                accessibilityLabel={c.future ? undefined : `${c.m} minutes`}
                style={{ aspectRatio: 1, borderRadius: 4, backgroundColor: c.future ? 'transparent' : shade(c.m), borderWidth: c.today ? 2 : 0, borderColor: colors.ink }}
              />
            </View>
          ))}
        </View>
      </Card>

      <Card>
        <Label>by layer</Label>
        {layers.map((l) => {
          const p = layerProgress(state, l.id, now);
          const v = p.total ? p.done / p.total : 0;
          return (
            <View key={l.id} style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <Body style={{ width: 150, fontSize: 12.5 }} numberOfLines={1}>
                {l.id} · {l.title}
              </Body>
              <Bar value={v} color={v >= 0.6 ? colors.good : colors.accent} />
              <Mono style={{ width: 36, textAlign: 'right', fontSize: 11, color: colors.muted }}>{Math.round(v * 100)}%</Mono>
            </View>
          );
        })}
      </Card>

      <Card style={{ gap: 0 }}>
        <Label>settings</Label>
        <View style={{ gap: 8, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.border }}>
          <Body style={{ fontSize: 14, fontFamily: fonts.sansMedium }}>Daily goal</Body>
          <Segmented
            label="Daily goal"
            value={st.goal}
            onChange={(goal) => updateSettings({ goal })}
            options={[10, 15, 20, 30].map((g) => ({ value: g as 10 | 15 | 20 | 30, label: `${g} min` }))}
          />
        </View>
        <View style={{ gap: 8, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.border }}>
          <Body style={{ fontSize: 14, fontFamily: fonts.sansMedium }}>Start new concepts at</Body>
          <Segmented
            label="Start new concepts at"
            value={st.startAt}
            onChange={(startAt) => updateSettings({ startAt })}
            options={[
              { value: 'see', label: 'The beginning' },
              { value: 'try', label: 'Try it' },
            ]}
          />
          <Muted style={{ fontSize: 12 }}>The beginning is Watch it (where there's a video), then Unpack it. Try it skips straight to the worked example, for topics you half-know from work.</Muted>
        </View>
        <SettingRow label="Show Prove it by default" help="Include the step that shows why each idea works.">
          <Toggle label="Show Prove it by default" value={st.proveDefault} onChange={(proveDefault) => updateSettings({ proveDefault })} />
        </SettingRow>
        <SettingRow label="Code appendix" help={'A collapsed "the line you\'d write" note on Unpack it pages.'}>
          <Toggle label="Code appendix" value={st.code} onChange={(code) => updateSettings({ code })} />
        </SettingRow>
        {st.code ? (
          <View style={{ gap: 8, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.border }}>
            <Body style={{ fontSize: 14, fontFamily: fonts.sansMedium }}>Code language</Body>
            <Segmented
              label="Code language"
              value={st.codeLang}
              onChange={(codeLang) => updateSettings({ codeLang })}
              options={[
                { value: 'python', label: 'Python' },
                { value: 'sql', label: 'SQL' },
                { value: 'both', label: 'Both' },
              ]}
            />
          </View>
        ) : null}
        <View style={{ gap: 8, paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: colors.border }}>
          <Body style={{ fontSize: 14, fontFamily: fonts.sansMedium }}>Daily reminder</Body>
          <Segmented
            label="Daily reminder"
            value={st.reminder}
            onChange={(reminder) => {
              updateSettings({ reminder });
              applyReminder(reminder).then((ok) => {
                if (!ok) {
                  updateSettings({ reminder: 'off' });
                  Alert.alert('Notifications are off', 'To get reminders, allow notifications for Expo Go (or Monty) in the iPhone Settings app.');
                }
              });
            }}
            options={reminderTimes.map((t) => ({ value: t as string, label: t === 'off' ? 'Off' : t }))}
          />
          <Muted style={{ fontSize: 12 }}>A daily nudge to review what’s fading.</Muted>
        </View>
        <SettingRow label="Show Monty" help="Your guide around the app. Turn him off for a quieter look.">
          <Toggle label="Show Monty" value={st.monty} onChange={(monty) => updateSettings({ monty })} />
        </SettingRow>
        <SettingRow label="Reduce motion" help="Keep animations to a minimum.">
          <Toggle label="Reduce motion" value={st.reduceMotion} onChange={(reduceMotion) => updateSettings({ reduceMotion })} />
        </SettingRow>
      </Card>
      <Button kind="secondary" label={state.profile ? 'Edit my path' : 'Build my path'} onPress={() => router.push('/profile')} />
      <Button kind="secondary" label="Replay the introduction" onPress={() => {
        replayIntro();
        router.replace('/welcome');
      }} />
      <Button kind="secondary" label="Reset all progress" onPress={confirmReset} />
      <Muted style={{ textAlign: 'center' }}>Monty · everything is stored on this phone</Muted>
    </Screen>
  );
}
