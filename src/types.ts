export type MainCounterKey =
  | 'vueltas'
  | 'stops'
  | 'misiones'
  | 'propiedades'
  | 'esbirros'
  | 'puntos_victoria';

export type NestedCounterKey = 'simpatia';

export type StatCounterKey = 'ataque' | 'defensa' | 'movimiento';

export type CounterKey = MainCounterKey | NestedCounterKey | StatCounterKey;

/** Valores de los seis contadores principales, Simpatía y los modificadores. */
export type CounterValues = Record<CounterKey, number>;

/** Número de jugador: de 1 a 5. */
export type PlayerNumber = 1 | 2 | 3 | 4 | 5;

/** Icono de las barras de modificadores. */
export type StatGlyph = 'sword' | 'shield' | 'run';

/** Tamaño responsivo compartido por las barras y las antorchas. */
export type CardSize = 'regular' | 'compact' | 'tiny';

export interface CounterAccent {
  /** Tono claro para el número y los títulos. */
  title: string;
  /** Tono medio para adornos y texto secundario. */
  titleSoft: string;
  /** Fondo superior de la placa con el nombre. */
  bannerTop: string;
  /** Fondo inferior de la placa con el nombre. */
  bannerBottom: string;
  /** Borde de la tarjeta. */
  border: string;
  /** Resplandor interior del escudo. */
  glow: string;
  /** Interiores del escudo. */
  crestTop: string;
  crestBottom: string;
  /** Marcas de la barra de progreso. */
  pip: string;
  pipBright: string;
  /** Remaches y bordes metálicos. */
  edge: string;
  edgeBright: string;
}

interface BaseCounterConfig<K extends CounterKey> {
  key: K;
  title: string;
  accent: CounterAccent;
  min: number;
  max: number;
  initial: number;
}

export interface CounterConfig extends BaseCounterConfig<MainCounterKey> {
  numeral: string;
}

export interface NestedCounterConfig extends BaseCounterConfig<NestedCounterKey> {}

export interface StatCounterConfig extends BaseCounterConfig<StatCounterKey> {
  glyph: StatGlyph;
}

export interface PlayerConfig {
  number: PlayerNumber;
  name: string;
  /** Nombre del color del jugador (Oro, Ascua, Violeta, Musgo, Marea). */
  colorName: string;
  accent: CounterAccent;
}
