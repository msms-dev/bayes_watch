import { Tabs } from 'expo-router';
import { AtlasIcon, CasesIcon, GymIcon, HomeIcon, MeIcon } from '../../components/icons.tsx';
import { colors, fonts } from '../../theme/tokens.ts';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: { backgroundColor: colors.bg, borderTopColor: colors.border },
        tabBarLabelStyle: { fontFamily: fonts.monoBold, fontSize: 10, letterSpacing: 0.5 },
        sceneStyle: { backgroundColor: colors.bg },
      }}
    >
      <Tabs.Screen name="index" options={{ title: 'HOME', tabBarIcon: ({ color }) => <HomeIcon color={String(color)} /> }} />
      <Tabs.Screen name="atlas" options={{ title: 'ATLAS', tabBarIcon: ({ color }) => <AtlasIcon color={String(color)} /> }} />
      <Tabs.Screen name="gym" options={{ title: 'GYM', tabBarIcon: ({ color }) => <GymIcon color={String(color)} /> }} />
      <Tabs.Screen name="cases" options={{ title: 'CASES', tabBarIcon: ({ color }) => <CasesIcon color={String(color)} /> }} />
      <Tabs.Screen name="me" options={{ title: 'ME', tabBarIcon: ({ color }) => <MeIcon color={String(color)} /> }} />
    </Tabs>
  );
}
