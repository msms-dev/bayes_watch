import React, { useEffect, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
  Keyboard,
  Platform,
  InputAccessoryView,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, type Href } from 'expo-router';
import Svg, { Line, Path } from 'react-native-svg';
import { colors, fonts, radius, space } from '../theme/tokens.ts';

type TxtProps = { children?: React.ReactNode; style?: StyleProp<TextStyle>; numberOfLines?: number; selectable?: boolean };

export const H1 = ({ children, style }: TxtProps) => (
  <Text accessibilityRole="header" style={[s.h1, style]}>
    {children}
  </Text>
);
export const H2 = ({ children, style }: TxtProps) => (
  <Text accessibilityRole="header" style={[s.h2, style]}>
    {children}
  </Text>
);
export const Body = ({ children, style, numberOfLines }: TxtProps) => (
  <Text style={[s.body, style]} numberOfLines={numberOfLines}>
    {children}
  </Text>
);
export const Soft = ({ children, style, numberOfLines }: TxtProps) => (
  <Text style={[s.body, { color: colors.inkSoft, fontSize: 14 }, style]} numberOfLines={numberOfLines}>
    {children}
  </Text>
);
export const Muted = ({ children, style, numberOfLines }: TxtProps) => (
  <Text style={[s.muted, style]} numberOfLines={numberOfLines}>
    {children}
  </Text>
);
export const Mono = ({ children, style, numberOfLines }: TxtProps) => (
  <Text style={[s.mono, style]} numberOfLines={numberOfLines}>
    {children}
  </Text>
);
export const Kicker = ({ children, style }: TxtProps) => <Text style={[s.kicker, style]}>{children}</Text>;
/** Small uppercase section label, e.g. "Formula". */
export const Label = ({ children, style, color }: TxtProps & { color?: string }) => (
  <Text accessibilityRole="header" style={[s.label, color ? { color } : null, style]}>
    {children}
  </Text>
);

/** Shared id for the iOS "Done" bar above the keyboard (rendered once in the root layout). */
export const KEYBOARD_DONE_ID = 'bw-keyboard-done';

/** iOS keyboards for numbers and multi-line text have no way to close; this adds a Done bar. */
export function KeyboardDoneBar() {
  if (Platform.OS !== 'ios') return null;
  return (
    <InputAccessoryView nativeID={KEYBOARD_DONE_ID} backgroundColor={colors.surface}>
      <View style={{ flexDirection: 'row', justifyContent: 'flex-end', borderTopWidth: 1, borderTopColor: colors.border, paddingHorizontal: 12 }}>
        <Pressable accessibilityRole="button" accessibilityLabel="Close keyboard" onPress={() => Keyboard.dismiss()} style={{ minHeight: 44, minWidth: 64, alignItems: 'flex-end', justifyContent: 'center' }}>
          <Text style={{ color: colors.accent, fontFamily: fonts.sansSemi, fontSize: 16 }}>Done</Text>
        </Pressable>
      </View>
    </InputAccessoryView>
  );
}

function useKeyboardOpen(): boolean {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const show = Keyboard.addListener(Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow', () => setOpen(true));
    const hide = Keyboard.addListener(Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide', () => setOpen(false));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);
  return open;
}

/** Wide graph-paper squares and one faint rising curve, drawn behind a screen. It stays still while content scrolls. */
export function GridPaper() {
  const { width: w, height: h } = useWindowDimensions();
  const step = 56;
  const lines: React.ReactNode[] = [];
  for (let x = step; x < w; x += step) lines.push(<Line key={'x' + x} x1={x} x2={x} y1={0} y2={h} stroke={colors.paperLine} strokeWidth={1} />);
  for (let y = step; y < h; y += step) lines.push(<Line key={'y' + y} x1={0} x2={w} y1={y} y2={y} stroke={colors.paperLine} strokeWidth={1} />);
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Svg width={w} height={h}>
        {lines}
        <Path d={`M ${-10} ${h * 0.86} C ${w * 0.3} ${h * 0.83}, ${w * 0.55} ${h * 0.7}, ${w + 10} ${h * 0.52}`} fill="none" stroke={colors.paperCurve} strokeWidth={2} />
      </Svg>
    </View>
  );
}

export function Screen({
  children,
  footer,
  scroll = true,
  pad = true,
  grid = false,
}: {
  children: React.ReactNode;
  footer?: React.ReactNode;
  scroll?: boolean;
  pad?: boolean;
  /** Graph-paper background. Only the main screen of each tab uses it; pages you tap into stay plain so their own charts and videos don't clash with it. */
  grid?: boolean;
}) {
  const keyboardOpen = useKeyboardOpen();
  return (
    <SafeAreaView style={s.screen} edges={['top', 'left', 'right']}>
      {grid ? <GridPaper /> : null}
      {scroll ? (
        <ScrollView
          contentContainerStyle={[pad && s.screenPad, { gap: space.md, paddingBottom: 32 }]}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
          automaticallyAdjustKeyboardInsets
        >
          {children}
        </ScrollView>
      ) : (
        <Pressable accessible={false} onPress={() => Keyboard.dismiss()} style={[{ flex: 1 }, pad && s.screenPad, { gap: space.md }]}>
          {children}
        </Pressable>
      )}
      {footer && !keyboardOpen ? <View style={s.footer}>{footer}</View> : null}
    </SafeAreaView>
  );
}

export function Card({
  children,
  style,
  tone,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  tone?: string; // border colour
}) {
  return <View style={[s.card, tone ? { borderColor: tone } : null, style]}>{children}</View>;
}

export function Inset({ children, style, tone }: { children: React.ReactNode; style?: StyleProp<ViewStyle>; tone?: string }) {
  return <View style={[s.inset, tone ? { borderColor: tone } : null, style]}>{children}</View>;
}

export function Button({
  label,
  onPress,
  href,
  kind = 'primary',
  disabled,
  style,
}: {
  label: string;
  onPress?: () => void;
  href?: Href;
  kind?: 'primary' | 'secondary' | 'ghost';
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const router = useRouter();
  const press = () => {
    if (disabled) return;
    onPress?.();
    if (href) router.push(href);
  };
  const primary = kind === 'primary';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      onPress={press}
      style={({ pressed }) => [
        s.button,
        primary ? s.buttonPrimary : kind === 'secondary' ? s.buttonSecondary : s.buttonGhost,
        disabled && { opacity: 0.45 },
        pressed && { opacity: 0.8 },
        style,
      ]}
    >
      <Text style={[s.buttonText, { color: primary ? colors.onAccent : kind === 'secondary' ? colors.ink : colors.accent }]}>
        {label}
      </Text>
    </Pressable>
  );
}

export function BackHeader({ crumb, onBack }: { crumb: string; onBack?: () => void }) {
  const router = useRouter();
  return (
    <View style={s.header}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Back"
        onPress={() => (onBack ? onBack() : router.canGoBack() ? router.back() : router.replace('/'))}
        style={s.iconBtn}
      >
        <Svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke={colors.ink} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <Path d="M15 18l-6-6 6-6" />
        </Svg>
      </Pressable>
      <Text style={[s.muted, { flex: 1, textAlign: 'center' }]} numberOfLines={1}>
        {crumb}
      </Text>
      <Pressable accessibilityRole="button" accessibilityLabel="Home" onPress={() => router.navigate('/')} style={[s.iconBtn, { alignItems: 'flex-end' }]}>
        <Svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke={colors.ink} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
          <Path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />
        </Svg>
      </Pressable>
    </View>
  );
}

export function Segmented<T extends string | number>({
  options,
  value,
  onChange,
  label,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={label} style={s.segmented}>
      {options.map((o) => {
        const on = o.value === value;
        return (
          <Pressable
            key={String(o.value)}
            accessibilityRole="radio"
            accessibilityState={{ selected: on }}
            onPress={() => onChange(o.value)}
            style={[s.segment, on && { backgroundColor: colors.accent }]}
          >
            <Text style={[s.segmentText, { color: on ? colors.onAccent : colors.muted }]}>{o.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function Bar({ value, color = colors.accent, height = 6 }: { value: number; color?: string; height?: number }) {
  const pct = Math.max(0, Math.min(1, value)) * 100;
  return (
    <View style={{ height, borderRadius: height / 2, backgroundColor: colors.border, flex: 1, overflow: 'hidden' }}>
      <View style={{ width: `${pct}%`, height, borderRadius: height / 2, backgroundColor: color }} />
    </View>
  );
}

export function Toggle({ value, onChange, label }: { value: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked: value }}
      onPress={() => onChange(!value)}
      style={[s.toggle, { backgroundColor: value ? colors.accent : colors.bg, borderColor: value ? colors.accent : colors.borderStrong }]}
    >
      <View style={[s.knob, { left: value ? 23 : 3, backgroundColor: value ? colors.onAccent : colors.muted }]} />
    </Pressable>
  );
}

export function Chip({ label, onPress, color = colors.accent }: { label: string; onPress?: () => void; color?: string }) {
  return (
    <Pressable accessibilityRole={onPress ? 'button' : undefined} onPress={onPress} style={s.chip}>
      <Mono style={{ fontSize: 12, color }}>{label}</Mono>
    </Pressable>
  );
}

export function Bullets({ items, color = colors.ink }: { items: string[]; color?: string }) {
  return (
    <View style={{ gap: 8 }}>
      {items.map((t, i) => (
        <View key={i} style={{ flexDirection: 'row', gap: 10 }}>
          <Text style={[s.body, { color, fontSize: 14 }]}>•</Text>
          <Text style={[s.body, { flex: 1, fontSize: 14 }]}>{t}</Text>
        </View>
      ))}
    </View>
  );
}

/** Body text that renders **bold** and `code` segments. */
export function Rich({ text, style }: { text: string; style?: StyleProp<TextStyle> }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return (
    <Text style={[s.body, style]}>
      {parts.map((p, i) =>
        p.startsWith('**') ? (
          <Text key={i} style={{ fontFamily: fonts.sansSemi }}>
            {p.slice(2, -2)}
          </Text>
        ) : p.startsWith('`') && p.endsWith('`') && p.length > 1 ? (
          <Text key={i} style={{ fontFamily: fonts.mono, fontSize: 13, color: colors.accent }}>
            {p.slice(1, -1)}
          </Text>
        ) : (
          p
        ),
      )}
    </Text>
  );
}

export const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  screenPad: { paddingHorizontal: space.screen, paddingTop: 8 },
  footer: { paddingHorizontal: space.screen, paddingTop: 10, paddingBottom: 16, borderTopWidth: 1, borderTopColor: colors.border, backgroundColor: colors.bg },
  h1: { fontFamily: fonts.sansSemi, fontSize: 28, lineHeight: 34, color: colors.ink, letterSpacing: -0.3 },
  h2: { fontFamily: fonts.sansSemi, fontSize: 18, lineHeight: 24, color: colors.ink },
  body: { fontFamily: fonts.sans, fontSize: 15, lineHeight: 22, color: colors.ink },
  muted: { fontFamily: fonts.sans, fontSize: 13, lineHeight: 19, color: colors.muted },
  mono: { fontFamily: fonts.mono, fontSize: 14, lineHeight: 21, color: colors.ink },
  kicker: { fontFamily: fonts.sansSemi, fontSize: 12, letterSpacing: 0.8, color: colors.accent },
  label: { fontFamily: fonts.sansSemi, fontSize: 12, letterSpacing: 0.8, color: colors.muted, textTransform: 'uppercase' },
  card: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, padding: space.card, gap: 10 },
  inset: { backgroundColor: colors.surfaceInset, borderWidth: 1, borderColor: colors.border, borderRadius: radius.sm, padding: 12, gap: 6 },
  button: { minHeight: 52, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 },
  buttonPrimary: { backgroundColor: colors.accent },
  buttonSecondary: { borderWidth: 1, borderColor: colors.border, minHeight: 44, borderRadius: radius.sm, backgroundColor: colors.bg },
  buttonGhost: { minHeight: 44 },
  buttonText: { fontFamily: fonts.sansSemi, fontSize: 16 },
  header: { flexDirection: 'row', alignItems: 'center', height: 44 },
  iconBtn: { width: 44, height: 44, justifyContent: 'center' },
  segmented: { flexDirection: 'row', borderWidth: 1, borderColor: colors.border, borderRadius: radius.sm, overflow: 'hidden', backgroundColor: colors.bg },
  segment: { flex: 1, minHeight: 36, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8 },
  segmentText: { fontFamily: fonts.sansMedium, fontSize: 13 },
  toggle: { width: 50, height: 30, borderRadius: 15, borderWidth: 1 },
  knob: { position: 'absolute', top: 3, width: 22, height: 22, borderRadius: 11 },
  chip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: radius.sm, borderWidth: 1, borderColor: colors.border },
});
