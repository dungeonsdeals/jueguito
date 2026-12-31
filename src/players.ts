import { ACCENTS } from './accents';
import type { PlayerConfig, PlayerNumber } from './types';

export const MIN_PLAYER = 1;
export const MAX_PLAYER = 5;

/** Los cinco jugadores, cada uno con su propio color. */
export const PLAYERS: PlayerConfig[] = [
  {
    number: 1,
    name: 'Jugador 1',
    colorName: 'Oro',
    accent: ACCENTS.gold,
  },
  {
    number: 2,
    name: 'Jugador 2',
    colorName: 'Ascua',
    accent: ACCENTS.ember,
  },
  {
    number: 3,
    name: 'Jugador 3',
    colorName: 'Violeta',
    accent: ACCENTS.violet,
  },
  {
    number: 4,
    name: 'Jugador 4',
    colorName: 'Musgo',
    accent: ACCENTS.moss,
  },
  {
    number: 5,
    name: 'Jugador 5',
    colorName: 'Marea',
    accent: ACCENTS.tide,
  },
];

export function isPlayerNumber(value: unknown): value is PlayerNumber {
  return (
    typeof value === 'number' &&
    Number.isInteger(value) &&
    value >= MIN_PLAYER &&
    value <= MAX_PLAYER
  );
}

export function clampPlayer(value: number): PlayerNumber {
  if (!Number.isFinite(value)) return 1;
  const rounded = Math.round(value);
  return Math.max(MIN_PLAYER, Math.min(MAX_PLAYER, rounded)) as PlayerNumber;
}

export function getPlayerConfig(player: PlayerNumber): PlayerConfig {
  return PLAYERS[player - 1];
}
