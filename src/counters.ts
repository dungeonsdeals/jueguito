import { ACCENTS } from './accents';
import type { CounterConfig, CounterValues } from './types';

export const MIN_COUNTER = 1;
export const MAX_COUNTER = 20;

export const INITIAL_COUNTERS: CounterValues = {
  vueltas: MIN_COUNTER,
  stops: MIN_COUNTER,
  simpatia: MIN_COUNTER,
  propiedades: MIN_COUNTER,
};

export const COUNTERS: CounterConfig[] = [
  {
    key: 'vueltas',
    title: 'Vueltas',
    numeral: 'I',
    accent: ACCENTS.gold,
  },
  {
    key: 'stops',
    title: 'Stops',
    numeral: 'II',
    accent: ACCENTS.ember,
  },
  {
    key: 'simpatia',
    title: 'Simpatía',
    numeral: 'III',
    accent: ACCENTS.violet,
  },
  {
    key: 'propiedades',
    title: 'Propiedades',
    numeral: 'IV',
    accent: ACCENTS.moss,
  },
];

export function clampCounter(value: number): number {
  if (!Number.isFinite(value)) return MIN_COUNTER;
  return Math.max(MIN_COUNTER, Math.min(MAX_COUNTER, Math.round(value)));
}
