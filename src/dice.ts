export type DieId = 'd4' | 'd6' | 'd10' | 'd12' | 'd20';

export interface DieSpec {
  id: DieId;
  label: string;
  sides: number;
}

/** Los cinco dados disponibles en la pantalla «Dados». */
export const DICE: readonly DieSpec[] = [
  { id: 'd4', label: 'D4', sides: 4 },
  { id: 'd6', label: 'D6', sides: 6 },
  { id: 'd10', label: 'D10', sides: 10 },
  { id: 'd12', label: 'D12', sides: 12 },
  { id: 'd20', label: 'D20', sides: 20 },
];

/**
 * Lanza un dado de `sides` caras y devuelve un entero entre 1 y `sides`.
 * Acepta un generador aleatorio opcional para poder probar la función.
 */
export function rollDie(
  sides: number,
  rng: () => number = Math.random,
): number {
  const faces = Math.max(1, Math.floor(sides));
  const value = Math.floor(rng() * faces) + 1;
  return Math.min(faces, Math.max(1, value));
}

/** Lanza el dado indicado (D4, D6, D10, D12 o D20). */
export function rollDiceDie(
  id: DieId,
  rng: () => number = Math.random,
): number {
  const die = DICE.find((candidate) => candidate.id === id);
  return rollDie(die ? die.sides : 1, rng);
}
