import React, { useState } from 'react';
import { LayoutAnimation, Pressable, Text, View } from 'react-native';
import type { ConceptDetail } from '../engine/types.ts';
import { colors, fonts } from '../theme/tokens.ts';
import { Rich } from './ui.tsx';

const SECTIONS: { key: keyof ConceptDetail; title: string; numbered?: boolean }[] = [
  { key: 'steps', title: 'Step by step', numbered: true },
  { key: 'choices', title: 'Choices and variants' },
  { key: 'tradeoffs', title: 'Trade-offs' },
  { key: 'evaluate', title: 'How to measure or evaluate it' },
  { key: 'assumptions', title: 'Assumptions and data needs' },
  { key: 'practice', title: 'In practice' },
];

const heading = { fontFamily: fonts.sansSemi, fontSize: 14, color: colors.ink } as const;

/** Expandable extra depth under "Overview & mechanics". */
export function MoreDetail({ detail }: { detail: ConceptDetail }) {
  const [open, setOpen] = useState(false);
  const toggle = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setOpen((o) => !o);
  };
  return (
    <View style={{ gap: 14 }}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        onPress={toggle}
        style={{ minHeight: 40, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderTopWidth: 1, borderTopColor: colors.border, paddingTop: 10 }}
      >
        <Text style={{ fontFamily: fonts.sansSemi, fontSize: 15, color: colors.accent }}>{open ? 'Less detail' : 'More detail'}</Text>
        <Text style={{ fontFamily: fonts.sansSemi, fontSize: 15, color: colors.accent }}>{open ? '−' : '+'}</Text>
      </Pressable>
      {open ? (
        <View style={{ gap: 16 }}>
          <View style={{ gap: 6 }}>
            <Text style={heading}>Purpose</Text>
            <Rich text={detail.purpose} style={{ fontSize: 14 }} />
          </View>
          {SECTIONS.map(({ key, title, numbered }) => {
            const items = detail[key] as string[] | undefined;
            if (!items?.length) return null;
            return (
              <View key={key} style={{ gap: 6 }}>
                <Text style={heading}>{title}</Text>
                {numbered ? (
                  <View style={{ gap: 8 }}>
                    {items.map((t, i) => (
                      <View key={i} style={{ flexDirection: 'row', gap: 10 }}>
                        <Text style={{ fontFamily: fonts.mono, fontSize: 13, color: colors.accent, width: 16 }}>{i + 1}</Text>
                        <Rich text={t} style={{ flex: 1, fontSize: 14 }} />
                      </View>
                    ))}
                  </View>
                ) : (
                  <View style={{ gap: 8 }}>
                    {items.map((t, i) => (
                      <View key={i} style={{ flexDirection: 'row', gap: 10 }}>
                        <Text style={{ fontFamily: fonts.sans, fontSize: 14, color: colors.muted }}>•</Text>
                        <Rich text={t} style={{ flex: 1, fontSize: 14 }} />
                      </View>
                    ))}
                  </View>
                )}
              </View>
            );
          })}
        </View>
      ) : null}
    </View>
  );
}
