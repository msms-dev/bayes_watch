import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { StepId } from './types.ts';
import type { Rating } from './srs.ts';
import {
  answerCase,
  initialState,
  markStep,
  migrate,
  rateConcept,
  setCaseChapter,
  setProfile,
  type AppState,
  type Settings,
} from './state.ts';
import type { Profile } from './profile.ts';
import { knownByProfile } from './path.ts';

const KEY = 'bayes-watch/state/v1';

interface Ctx {
  state: AppState;
  ready: boolean;
  now: number;
  completeStep: (id: string, step: StepId) => void;
  rate: (id: string, rating: Rating, correct: boolean | null) => void;
  chooseInCase: (caseId: string, chapter: number, choice: number) => void;
  openChapter: (caseId: string, chapter: number) => void;
  updateSettings: (patch: Partial<Settings>) => void;
  resetAll: () => void;
  finishIntro: () => void;
  replayIntro: () => void;
  dismissPointer: () => void;
  seeTip: (key: string) => void;
  saveProfile: (profile: Profile) => void;
}

const ProgressContext = createContext<Ctx | null>(null);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(initialState);
  const [ready, setReady] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => {
        if (raw) setState(migrate(JSON.parse(raw)));
      })
      .catch(() => {})
      .finally(() => setReady(true));
    const tick = setInterval(() => setNow(Date.now()), 60 * 1000);
    return () => clearInterval(tick);
  }, []);

  useEffect(() => {
    if (!ready) return;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => {
      AsyncStorage.setItem(KEY, JSON.stringify(state)).catch(() => {});
    }, 300);
  }, [state, ready]);

  const completeStep = useCallback((id: string, step: StepId) => {
    const t = Date.now();
    setNow(t);
    setState((s) => markStep(s, id, step, t));
  }, []);
  const rate = useCallback((id: string, rating: Rating, correct: boolean | null) => {
    const t = Date.now();
    setNow(t);
    setState((s) => rateConcept(s, id, rating, correct, t));
  }, []);
  const chooseInCase = useCallback((caseId: string, chapter: number, choice: number) => {
    setState((s) => answerCase(s, caseId, chapter, choice, Date.now()));
  }, []);
  const openChapter = useCallback((caseId: string, chapter: number) => {
    setState((s) => setCaseChapter(s, caseId, chapter));
  }, []);
  const updateSettings = useCallback((patch: Partial<Settings>) => {
    setState((s) => ({ ...s, settings: { ...s.settings, ...patch } }));
  }, []);
  const resetAll = useCallback(() => setState(initialState), []);
  const saveProfile = useCallback((profile: Profile) => setState((s) => setProfile(s, profile, knownByProfile(profile), Date.now())), []);
  const finishIntro = useCallback(() => setState((s) => ({ ...s, onboarding: { ...s.onboarding, introDone: true, pointer: true } })), []);
  const replayIntro = useCallback(() => setState((s) => ({ ...s, onboarding: { ...s.onboarding, introDone: false } })), []);
  const dismissPointer = useCallback(() => setState((s) => (s.onboarding.pointer ? { ...s, onboarding: { ...s.onboarding, pointer: false } } : s)), []);
  const seeTip = useCallback(
    (key: string) => setState((s) => (s.onboarding.tips.includes(key) ? s : { ...s, onboarding: { ...s.onboarding, tips: [...s.onboarding.tips, key] } })),
    [],
  );

  const value = useMemo(
    () => ({ state, ready, now, completeStep, rate, chooseInCase, openChapter, updateSettings, resetAll, finishIntro, replayIntro, dismissPointer, seeTip, saveProfile }),
    [state, ready, now, completeStep, rate, chooseInCase, openChapter, updateSettings, resetAll, finishIntro, replayIntro, dismissPointer, seeTip, saveProfile],
  );
  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress(): Ctx {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}
