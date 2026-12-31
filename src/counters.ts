import { ACCENTS } from './accents';
import type {
  CounterConfig,
  CounterKey,
  CounterValues,
  NestedCounterConfig,
  StatCounterConfig,
} from './types';

/** Barras principales de la pantalla de contadores. */
export const COUNTERS: CounterConfig[] = [
  {
    key: 'vueltas',
    title: 'Vueltas',
    numeral: 'I',
    accent: ACCENTS.gold,
    min: 0,
    max: 15,
    initial: 0,
  },
  {
    key: 'stops',
    title: 'Stops',
    numeral: 'II',
    accent: ACCENTS.ember,
    min: 0,
    max: 5,
    initial: 0,
  },
  {
    key: 'misiones',
    title: 'Misiones exitosas',
    numeral: 'III',
    accent: ACCENTS.violet,
    min: 0,
    max: 10,
    initial: 0,
  },
  {
    key: 'propiedades',
    title: 'Propiedades',
    numeral: 'IV',
    accent: ACCENTS.moss,
    min: 0,
    max: 15,
    initial: 0,
  },
  {
    key: 'esbirros',
    title: 'Esbirros derrotados',
    numeral: 'V',
    accent: ACCENTS.stone,
    min: 0,
    max: 10,
    initial: 0,
  },
  {
    key: 'puntos_victoria',
    title: 'Puntos de victoria',
    numeral: 'VI',
    accent: ACCENTS.tide,
    min: 0,
    max: 5,
    initial: 0,
  },
];

/** Contador pequeño de Simpatía que vive dentro de «Misiones exitosas». */
export const SIMPATIA_COUNTER: NestedCounterConfig = {
  key: 'simpatia',
  title: 'Simpatía',
  accent: ACCENTS.violet,
  min: -5,
  max: 5,
  initial: 0,
};

/** Modificadores: se despliegan con el botón «Modificadores». */
export const STAT_COUNTERS: StatCounterConfig[] = [
  {
    key: 'ataque',
    title: 'Ataque',
    glyph: 'sword',
    accent: ACCENTS.ember,
    min: -8,
    max: 8,
    initial: 0,
  },
  {
    key: 'defensa',
    title: 'Defensa',
    glyph: 'shield',
    accent: ACCENTS.tide,
    min: -8,
    max: 8,
    initial: 0,
  },
  {
    key: 'movimiento',
    title: 'Movimiento',
    glyph: 'run',
    accent: ACCENTS.gold,
    min: -8,
    max: 8,
    initial: 0,
  },
];

export const INITIAL_COUNTERS: CounterValues = {
  vueltas: 0,
  stops: 0,
  misiones: 0,
  simpatia: 0,
  propiedades: 0,
  esbirros: 0,
  puntos_victoria: 0,
  ataque: 0,
  defensa: 0,
  movimiento: 0,
};

const ALL_CONFIGS: Record<CounterKey, { min: number; max: number }> = {
  ...(Object.fromEntries(
    COUNTERS.map((config) => [config.key, { min: config.min, max: config.max }]),
  ) as Record<CounterConfig['key'], { min: number; max: number }>),
  [SIMPATIA_COUNTER.key]: {
    min: SIMPATIA_COUNTER.min,
    max: SIMPATIA_COUNTER.max,
  },
  ...(Object.fromEntries(
    STAT_COUNTERS.map((config) => [
      config.key,
      { min: config.min, max: config.max },
    ]),
  ) as Record<StatCounterConfig['key'], { min: number; max: number }>),
};

/** Todas las claves editables (sin duplicados) para carga y guardado. */
export const ALL_COUNTER_KEYS: CounterKey[] = [
  ...COUNTERS.map((config) => config.key),
  SIMPATIA_COUNTER.key,
  ...STAT_COUNTERS.map((config) => config.key),
];

/** Rango permitido de cada contador. */
export function getCounterRange(key: CounterKey): { min: number; max: number } {
  return ALL_CONFIGS[key];
}

/** Mantiene un contador dentro de su rango particular (0–15, −5–5, −8–8…). */
export function clampCounter(key: CounterKey, value: number): number {
  const range = ALL_CONFIGS[key];
  if (!Number.isFinite(value)) return range.min;
  return Math.max(range.min, Math.min(range.max, Math.round(value)));
}
