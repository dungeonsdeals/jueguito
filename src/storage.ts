import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  clampCounter,
  COUNTERS,
  INITIAL_COUNTERS,
} from './counters';
import { isPropertyId, type PropertyId } from './properties';
import type { CounterKey, CounterValues } from './types';

const COUNTERS_STORAGE_KEY = '@dungeon-deals/counters/v1';
const PROPERTY_STORAGE_KEY = '@dungeon-deals/property/v1';

export async function loadCounters(): Promise<CounterValues> {
  try {
    const stored = await AsyncStorage.getItem(COUNTERS_STORAGE_KEY);
    if (!stored) return { ...INITIAL_COUNTERS };

    const parsed: unknown = JSON.parse(stored);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ...INITIAL_COUNTERS };
    }

    const record = parsed as Partial<Record<CounterKey, unknown>>;
    const result: CounterValues = { ...INITIAL_COUNTERS };
    for (const { key } of COUNTERS) {
      const value = record[key];
      if (typeof value === 'number' && Number.isFinite(value)) {
        result[key] = clampCounter(value);
      }
    }
    return result;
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
