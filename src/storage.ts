import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  ALL_COUNTER_KEYS,
  clampCounter,
  INITIAL_COUNTERS,
} from './counters';
import {
  anyMissionBoxLit,
  createInitialMissionBoxes,
  sanitizeMissionBoxes,
  type MissionBoxSelection,
} from './missions';
import { clampPlayer, isPlayerNumber } from './players';
import { isPropertyId, type PropertyId } from './properties';
import type { CounterKey, CounterValues, PlayerNumber } from './types';
import {
  sanitizeVictorySelection,
  type VictorySelection,
} from './victory';

const COUNTERS_STORAGE_KEY = '@dungeon-deals/counters/v3';
const LEGACY_COUNTERS_V2_KEY = '@dungeon-deals/counters/v2';
const PROPERTY_STORAGE_KEY = '@dungeon-deals/property/v1';
const PLAYER_STORAGE_KEY = '@dungeon-deals/player/v1';
const VICTORY_STORAGE_KEY = '@dungeon-deals/victory/v1';
const MISSIONS_STORAGE_KEY = '@dungeon-deals/missions/v1';

/** Convierte un objeto guardado en contadores válidos para la versión actual. */
function sanitizeCounters(record: Record<string, unknown>): CounterValues {
  const result: CounterValues = { ...INITIAL_COUNTERS };
  for (const key of ALL_COUNTER_KEYS) {
    const value = record[key];
    if (typeof value === 'number' && Number.isFinite(value)) {
      result[key] = clampCounter(key, value);
    }
  }
  return result;
}

/**
 * Migración desde la versión anterior (v2): la Simpatía principal pasa a ser
 * la Simpatía interior de «Misiones exitosas», y Espada/Escudo/Flecha se
 * convierten en Ataque/Defensa/Movimiento. Los contadores nuevos empiezan en 0.
 */
function migrateLegacyV2(record: Record<string, unknown>): CounterValues {
  const result: CounterValues = { ...INITIAL_COUNTERS };
  const copy = (from: string, to: CounterKey) => {
    const value = record[from];
    if (typeof value === 'number' && Number.isFinite(value)) {
      result[to] = clampCounter(to, value);
    }
  };
  copy('vueltas', 'vueltas');
  copy('stops', 'stops');
  copy('propiedades', 'propiedades');
  copy('simpatia', 'simpatia');
  copy('espada', 'ataque');
  copy('escudo', 'defensa');
  // En v2 el modificador de Movimiento se guardaba como «flecha».
  if (typeof record.movimiento === 'number') {
    copy('movimiento', 'movimiento');
  } else {
    copy('flecha', 'movimiento');
  }
  return result;
}

function parseRecord(stored: string | null): Record<string, unknown> | null {
  if (!stored) return null;
  try {
    const parsed: unknown = JSON.parse(stored);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return null;
    }
    return parsed as Record<string, unknown>;
  } catch {
    return null;
  }
}

export async function loadCounters(): Promise<CounterValues> {
  try {
    const stored = await AsyncStorage.getItem(COUNTERS_STORAGE_KEY);
    if (stored) {
      const record = parseRecord(stored);
      return record ? sanitizeCounters(record) : { ...INITIAL_COUNTERS };
    }

    const legacy = parseRecord(
      await AsyncStorage.getItem(LEGACY_COUNTERS_V2_KEY),
    );
    if (legacy) return migrateLegacyV2(legacy);

    return { ...INITIAL_COUNTERS };
  } catch (error) {
    console.warn('No se pudieron cargar los contadores guardados.', error);
    return { ...INITIAL_COUNTERS };
  }
}

export async function saveCounters(values: CounterValues): Promise<void> {
  try {
    await AsyncStorage.setItem(COUNTERS_STORAGE_KEY, JSON.stringify(values));
  } catch (error) {
    console.warn('No se pudieron guardar los contadores.', error);
  }
}

/** Devuelve la propiedad elegida en la barra «Propiedades», o `null` si es la vista general. */
export async function loadSelectedProperty(): Promise<PropertyId | null> {
  try {
    const stored = await AsyncStorage.getItem(PROPERTY_STORAGE_KEY);
    return isPropertyId(stored) ? stored : null;
  } catch (error) {
    console.warn('No se pudo cargar la propiedad seleccionada.', error);
    return null;
  }
}

export async function saveSelectedProperty(
  propertyId: PropertyId | null,
): Promise<void> {
  try {
    if (propertyId === null) {
      await AsyncStorage.removeItem(PROPERTY_STORAGE_KEY);
    } else {
      await AsyncStorage.setItem(PROPERTY_STORAGE_KEY, propertyId);
    }
  } catch (error) {
    console.warn('No se pudo guardar la propiedad seleccionada.', error);
  }
}

/** Devuelve el último jugador elegido (1–5); por defecto, el 1. */
export async function loadPlayer(): Promise<PlayerNumber> {
  try {
    const stored = await AsyncStorage.getItem(PLAYER_STORAGE_KEY);
    if (stored === null) return 1;
    const parsed = Number(stored);
    return isPlayerNumber(parsed) ? parsed : clampPlayer(parsed);
  } catch (error) {
    console.warn('No se pudo cargar el jugador.', error);
    return 1;
  }
}

export async function savePlayer(player: PlayerNumber): Promise<void> {
  try {
    await AsyncStorage.setItem(PLAYER_STORAGE_KEY, String(player));
  } catch (error) {
    console.warn('No se pudo guardar el jugador.', error);
  }
}

/** Devuelve los títulos de victoria iluminados que se guardaron. */
export async function loadVictorySelection(): Promise<VictorySelection> {
  try {
    const stored = await AsyncStorage.getItem(VICTORY_STORAGE_KEY);
    if (!stored) return {};
    return sanitizeVictorySelection(JSON.parse(stored));
  } catch (error) {
    console.warn('No se pudieron cargar los títulos de victoria.', error);
    return {};
  }
}

export async function saveVictorySelection(
  selection: VictorySelection,
): Promise<void> {
  try {
    const active = sanitizeVictorySelection(selection);
    if (Object.keys(active).length === 0) {
      await AsyncStorage.removeItem(VICTORY_STORAGE_KEY);
    } else {
      await AsyncStorage.setItem(VICTORY_STORAGE_KEY, JSON.stringify(active));
    }
  } catch (error) {
    console.warn('No se pudieron guardar los títulos de victoria.', error);
  }
}

/** Devuelve los cuadros de misión (Two crowns, Dark night, New lands, Tortuga) encendidos. */
export async function loadMissionBoxes(): Promise<MissionBoxSelection> {
  try {
    const stored = await AsyncStorage.getItem(MISSIONS_STORAGE_KEY);
    if (!stored) return createInitialMissionBoxes();
    return sanitizeMissionBoxes(JSON.parse(stored));
  } catch (error) {
    console.warn('No se pudieron cargar los cuadros de misión.', error);
    return createInitialMissionBoxes();
  }
}

export async function saveMissionBoxes(
  selection: MissionBoxSelection,
): Promise<void> {
  try {
    const active = sanitizeMissionBoxes(selection);
    if (!anyMissionBoxLit(active)) {
      await AsyncStorage.removeItem(MISSIONS_STORAGE_KEY);
    } else {
      await AsyncStorage.setItem(MISSIONS_STORAGE_KEY, JSON.stringify(active));
    }
  } catch (error) {
    console.warn('No se pudieron guardar los cuadros de misión.', error);
  }
}
