/** Cuadros de misión seleccionables dentro del contador «Misiones exitosas». */
export type MissionBoxId =
  | 'two-crowns'
  | 'dark-night'
  | 'new-lands'
  | 'tortuga';

export interface MissionBox {
  id: MissionBoxId;
  /** Nombre del cuadro tal como lo indicó el usuario. */
  label: string;
}

export const MISSION_BOXES: MissionBox[] = [
  { id: 'two-crowns', label: 'Two crowns' },
  { id: 'dark-night', label: 'Dark night' },
  { id: 'new-lands', label: 'New lands' },
  { id: 'tortuga', label: 'Tortuga' },
];

export const MISSION_BOX_IDS = MISSION_BOXES.map((box) => box.id);

/** Cada cuadro se enciende o se apaga de forma independiente. */
export type MissionBoxSelection = Record<MissionBoxId, boolean>;

export function createInitialMissionBoxes(): MissionBoxSelection {
  return {
    'two-crowns': false,
    'dark-night': false,
    'new-lands': false,
    tortuga: false,
  };
}

export function isMissionBoxId(value: unknown): value is MissionBoxId {
  return (
    typeof value === 'string' &&
    (MISSION_BOX_IDS as string[]).includes(value)
  );
}

/** Enciende el cuadro si estaba apagado y lo apaga si estaba encendido. */
export function toggleMissionBox(
  selection: MissionBoxSelection,
  id: MissionBoxId,
): MissionBoxSelection {
  return { ...selection, [id]: !selection[id] };
}

/** Deja solo cuadros conocidos y con valor booleano (para datos guardados). */
export function sanitizeMissionBoxes(value: unknown): MissionBoxSelection {
  const clean = createInitialMissionBoxes();
  if (!value || typeof value !== 'object' || Array.isArray(value)) return clean;
  const record = value as Record<string, unknown>;
  for (const box of MISSION_BOXES) {
    if (record[box.id] === true) clean[box.id] = true;
  }
  return clean;
}

export function anyMissionBoxLit(selection: MissionBoxSelection): boolean {
  return MISSION_BOXES.some((box) => selection[box.id]);
}
