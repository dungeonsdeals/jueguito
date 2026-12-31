export type CounterKey = 'vueltas' | 'stops' | 'simpatia' | 'propiedades';

/** Valores de los cuatro contadores de la mazmorra. */
export type CounterValues = Record<CounterKey, number>;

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

export interface CounterConfig {
  key: CounterKey;
  title: string;
  numeral: string;
  accent: CounterAccent;
}
