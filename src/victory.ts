/** Puntos de victoria necesarios para ganar la partida. */
export const VICTORY_LIMIT = 5;

export type VictoryTitleId =
  | 'magnate'
  | 'cien-acres'
  | 'sobreviviente'
  | 'heroe-legendario'
  | 'conquistador'
  | 'aventurero'
  | 'cazador-de-bestias'
  | 'viajero'
  | 'explorador'
  | 'contrabandista';

/** «base» es la única opción de casi todos los títulos. */
export type VictoryChoiceId = 'base' | 'solo' | 'conjunto';

export interface VictoryOption {
  id: VictoryChoiceId;
  points: number;
  /** Texto corto de puntos: «+3 PV». */
  pointsLabel: string;
  /** Aclaración opcional: «En solitario», «En conjunto · 2 PV c/u». */
  detail?: string;
}

export interface VictoryTitle {
  id: VictoryTitleId;
  name: string;
  description: string;
  options: VictoryOption[];
}

/** Selección actual: solo aparecen los títulos iluminados. */
export type VictorySelection = Partial<Record<VictoryTitleId, VictoryChoiceId>>;

/**
 * Títulos de victoria en el orden en que los indicó el usuario.
 * Cada uno otorga los puntos que suma el contador automático de PV.
 */
export const VICTORY_TITLES: VictoryTitle[] = [
  {
    id: 'magnate',
    name: 'Magnate',
    description: 'Adquiere 8 propiedades.',
    options: [{ id: 'base', points: 3, pointsLabel: '+3 PV' }],
  },
  {
    id: 'cien-acres',
    name: '100 acres',
    description: 'Adquiere todos los bosques.',
    options: [{ id: 'base', points: 2, pointsLabel: '+2 PV' }],
  },
  {
    id: 'sobreviviente',
    name: 'Sobreviviente',
    description: 'Sé el último jugador con vida.',
    options: [{ id: 'base', points: 4, pointsLabel: '+4 PV' }],
  },
  {
    id: 'heroe-legendario',
    name: 'Héroe Legendario',
    description: 'Derrota a un jefe, solo o con ayuda de otro jugador.',
    options: [
      {
        id: 'solo',
        points: 3,
        pointsLabel: '+3 PV',
        detail: 'En solitario',
      },
      {
        id: 'conjunto',
        points: 2,
        pointsLabel: '+2 PV',
        detail: 'En conjunto · 2 PV c/u',
      },
    ],
  },
  {
    id: 'conquistador',
    name: 'Conquistador',
    description: 'Elimina a otro jugador.',
    options: [{ id: 'base', points: 2, pointsLabel: '+2 PV' }],
  },
  {
    id: 'aventurero',
    name: 'Aventurero',
    description: 'Termina con éxito 3 misiones cualesquiera.',
    options: [{ id: 'base', points: 2, pointsLabel: '+2 PV' }],
  },
  {
    id: 'cazador-de-bestias',
    name: 'Cazador de bestias',
    description: 'Elimina 4 esbirros.',
    options: [{ id: 'base', points: 1, pointsLabel: '+1 PV' }],
  },
  {
    id: 'viajero',
    name: 'Viajero',
    description: 'Visita cada ciudad del tablero.',
    options: [{ id: 'base', points: 1, pointsLabel: '+1 PV' }],
  },
  {
    id: 'explorador',
    name: 'Explorador',
    description: 'Pasa por la casilla de salida 4 veces.',
    options: [{ id: 'base', points: 1, pointsLabel: '+1 PV' }],
  },
  {
    id: 'contrabandista',
    name: 'Contrabandista',
    description: 'Vende 3 objetos en el mercado negro.',
    options: [{ id: 'base', points: 1, pointsLabel: '+1 PV' }],
  },
];

export const VICTORY_TITLE_IDS = VICTORY_TITLES.map((title) => title.id);

export function isVictoryTitleId(value: unknown): value is VictoryTitleId {
  return (
    typeof value === 'string' &&
    (VICTORY_TITLE_IDS as string[]).includes(value)
  );
}

export function getVictoryTitle(id: VictoryTitleId): VictoryTitle {
  return VICTORY_TITLES.find((title) => title.id === id) ?? VICTORY_TITLES[0];
}

/** Opción válida para un título; `null` si no pertenece a él. */
export function getVictoryOption(
  titleId: VictoryTitleId,
  choiceId: unknown,
): VictoryOption | null {
  if (typeof choiceId !== 'string') return null;
  return (
    getVictoryTitle(titleId).options.find((option) => option.id === choiceId) ??
    null
  );
}

/** Puntos que aporta un título iluminado (0 si está apagado). */
export function getTitlePoints(
  selection: VictorySelection,
  titleId: VictoryTitleId,
): number {
  const choice = selection[titleId];
  if (!choice) return 0;
  return getVictoryOption(titleId, choice)?.points ?? 0;
}

/** Sumatoria de los títulos iluminados; es el valor del contador de PV. */
export function getVictoryPoints(selection: VictorySelection): number {
  return VICTORY_TITLES.reduce(
    (total, title) => total + getTitlePoints(selection, title.id),
    0,
  );
}

/**
 * Ilumina o apaga un título respetando las reglas:
 * - Volver a tocar la opción iluminada la apaga.
 * - El título solo puede aportar una de sus opciones (solitario o conjunto).
 * - La sumatoria nunca supera los 5 PV que piden el contador y la victoria.
 */
export function toggleVictoryChoice(
  selection: VictorySelection,
  titleId: VictoryTitleId,
  choiceId: VictoryChoiceId,
): VictorySelection {
  const option = getVictoryOption(titleId, choiceId);
  if (!option) return selection;

  if (selection[titleId] === choiceId) {
    const next = { ...selection };
    delete next[titleId];
    return next;
  }

  const currentTotal = getVictoryPoints(selection);
  const previousPoints = getTitlePoints(selection, titleId);
  const nextTotal = currentTotal - previousPoints + option.points;
  if (nextTotal > VICTORY_LIMIT) return selection;

  return { ...selection, [titleId]: choiceId };
}

/** Deja solo títulos y opciones válidos (para datos guardados). */
export function sanitizeVictorySelection(value: unknown): VictorySelection {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  const record = value as Record<string, unknown>;
  const clean: VictorySelection = {};

  for (const title of VICTORY_TITLES) {
    const option = getVictoryOption(title.id, record[title.id]);
    if (option) clean[title.id] = option.id;
  }

  // Si un dato viejo o manipulado supera el límite, se respeta el orden de
  // la lista y se descartan los títulos que ya no caben.
  const capped: VictorySelection = {};
  let total = 0;
  for (const title of VICTORY_TITLES) {
    const choice = clean[title.id];
    if (!choice) continue;
    const points = getVictoryOption(title.id, choice)?.points ?? 0;
    if (total + points > VICTORY_LIMIT) continue;
    capped[title.id] = choice;
    total += points;
  }
  return capped;
}
