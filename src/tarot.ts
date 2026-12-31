import type { AccentKey } from './properties';

export type TarotCategoryId = 'arcanos' | 'copas' | 'bastos' | 'oros' | 'espadas';
export type TarotGlyphName = 'arcanos' | 'copas' | 'bastos' | 'oros' | 'espadas';

export interface TarotCard {
  /** Número romano, «As» o valor numérico que aparece en la esquina. */
  mark: string;
  /** Nombre completo de la carta. */
  name: string;
  /** Efecto o regla de la carta, con la ortografía normalizada. */
  effect: string;
}

export interface TarotCategory {
  id: TarotCategoryId;
  /** Etiqueta visible en el cuadrito: «1* Arcanos Mayores». */
  label: string;
  /** Nombre limpio para la cabecera del listado. */
  name: string;
  index: number;
  accentKey: AccentKey;
  glyph: TarotGlyphName;
  cards: TarotCard[];
}

/** Figuras de los palos menores: Rey, Caballero, Sota y Reina. */
export type TarotRank = 'rey' | 'caballero' | 'sota' | 'reina';

const TAROT_RANKS: Record<string, TarotRank> = {
  rey: 'rey',
  caballero: 'caballero',
  sota: 'sota',
  reina: 'reina',
};

/** Devuelve el rango de una figura o `null` si la marca no es una figura. */
export function getTarotRank(mark: string): TarotRank | null {
  return TAROT_RANKS[mark.trim().toLowerCase()] ?? null;
}

/** Nombre accesible de cada icono de rango. */
export const TAROT_RANK_LABELS: Record<TarotRank, string> = {
  rey: 'Corona de rey',
  caballero: 'Armadura de caballero',
  sota: 'Mensaje de sota',
  reina: 'Corona de reina',
};

/**
 * Baraja del DLC taroc: 5 palos y 78 cartas en el orden indicado por el
 * usuario (22 arcanos mayores + 14 cartas por cada palo menor).
 * Se normalizaron tildes y erratas evidentes sin cambiar ninguna regla.
 */
export const TAROT_CATEGORIES: TarotCategory[] = [
  {
    id: 'arcanos',
    label: '1* Arcanos Mayores',
    name: 'Arcanos Mayores',
    index: 1,
    accentKey: 'violet',
    glyph: 'arcanos',
    cards: [
      {
        mark: '0',
        name: 'El Loco',
        effect: 'Te mueves a cualquier casilla al azar (tira D20 y te mueves).',
      },
      {
        mark: 'I',
        name: 'El Mago',
        effect: '+3 de daño en el próximo hechizo que lances.',
      },
      {
        mark: 'II',
        name: 'La Suma Sacerdotisa',
        effect:
          'Ves el futuro: mira las próximas 3 cartas del mazo del tarot y elige 1.',
      },
      {
        mark: 'III',
        name: 'La Emperatriz',
        effect: 'Ganas 10 de oro por cada territorio que poseas.',
      },
      {
        mark: 'IV',
        name: 'El Emperador',
        effect:
          'Controlas el territorio enemigo más cercano que esté delante de ti.',
      },
      {
        mark: 'V',
        name: 'El Hierofante',
        effect:
          'Cambias una regla del juego por 1 ronda (ej.: rentas dobles).',
      },
      {
        mark: 'VI',
        name: 'Los Enamorados',
        effect:
          'Obligas a dos jugadores a intercambiar posiciones y una propiedad.',
      },
      {
        mark: 'VII',
        name: 'El Carro',
        effect: 'Avanzas el doble de casillas el próximo turno.',
      },
      {
        mark: 'VIII',
        name: 'La Fuerza',
        effect: 'Tu próximo ataque ignora las armaduras.',
      },
      {
        mark: 'IX',
        name: 'El Ermitaño',
        effect: 'Nadie te puede atacar hasta pasar por la salida.',
      },
      {
        mark: 'X',
        name: 'La Rueda',
        effect:
          'Todos tiran D6: el de menor resultado pierde 2 PV; los demás se curan 2 PV.',
      },
      {
        mark: 'XI',
        name: 'La Justicia',
        effect:
          'Todos los jugadores pierden y ganan oro hasta tener 300.',
      },
      {
        mark: 'XII',
        name: 'El Colgado',
        effect: 'Pierdes 3 PS, pero ganas 100 de oro.',
      },
      {
        mark: 'XIII',
        name: 'La Muerte',
        effect: 'Eliminas un monstruo de la mazmorra sin pelear.',
      },
      {
        mark: 'XIV',
        name: 'La Templanza',
        effect: 'Cambias un objeto por un hechizo, o viceversa.',
      },
      {
        mark: 'XV',
        name: 'El Diablo',
        effect:
          'Pacto: +50 de oro extra por salida, pero −2 PS cada vez que pases.',
      },
      {
        mark: 'XVI',
        name: 'La Torre',
        effect:
          'Una casilla al azar es destruida (2 dados D20 desde tu ubicación).',
      },
      {
        mark: 'XVII',
        name: 'La Estrella',
        effect: 'Recuperas todos tus PV, PM y Arm.',
      },
      {
        mark: 'XVIII',
        name: 'La Luna',
        effect:
          'Todos los jugadores lanzan D12 en su próximo turno: los pares se mueven hacia adelante y los impares hacia atrás.',
      },
      {
        mark: 'XIX',
        name: 'El Sol',
        effect: 'Te mueves a la salida y ganas 100 de oro extra.',
      },
      {
        mark: 'XX',
        name: 'El Juicio',
        effect: 'Todos los jugadores muertos reviven con 1 PS.',
      },
      {
        mark: 'XXI',
        name: 'El Mundo',
        effect: 'Ganas la partida si tienes 5 territorios o más.',
      },
    ],
  },
  {
    id: 'copas',
    label: '2* Copas',
    name: 'Copas',
    index: 2,
    accentKey: 'tide',
    glyph: 'copas',
    cards: [
      {
        mark: 'As',
        name: 'As de Copas',
        effect: 'Cura 3 PS a ti o a otro jugador.',
      },
      {
        mark: '2',
        name: '2 de Copas',
        effect: 'Todos los jugadores ganan 1 PV.',
      },
      {
        mark: '3',
        name: '3 de Copas',
        effect: 'Todos los jugadores pierden 1 PV.',
      },
      {
        mark: '4',
        name: '4 de Copas',
        effect: 'Te vuelves inmune a trampas por 2 turnos.',
      },
      {
        mark: '5',
        name: '5 de Copas',
        effect: 'Un jugador elige: darte 50 de oro o perder 2 PV.',
      },
      {
        mark: '6',
        name: '6 de Copas',
        effect:
          'Hechizo: puedes revivir a un jugador eliminado con 1 PV (solo 1 vez).',
      },
      {
        mark: '7',
        name: '7 de Copas',
        effect: 'El próximo que te ataque falla automáticamente.',
      },
      {
        mark: '8',
        name: '8 de Copas',
        effect: 'Cumples una misión en curso.',
      },
      {
        mark: '9',
        name: '9 de Copas',
        effect: 'Ganas +5 PV máximo permanente.',
      },
      {
        mark: '10',
        name: '10 de Copas',
        effect: 'Todos los jugadores intercambian objetos.',
      },
      {
        mark: 'Rey',
        name: 'Rey de Copas',
        effect: 'Los jugadores no pueden hacerte daño (2 vueltas al tablero).',
      },
      {
        mark: 'Caballero',
        name: 'Caballero de Copas',
        effect: 'Obtienes un esbirro como compañero.',
      },
      {
        mark: 'Sota',
        name: 'Sota de Copas',
        effect: 'Cuando vayas a recibir daño, te curas.',
      },
      {
        mark: 'Reina',
        name: 'Reina de Copas',
        effect:
          'Te alías con un jugador: ya no se pagan renta ni se hacen daño.',
      },
    ],
  },
  {
    id: 'bastos',
    label: '3* Bastos',
    name: 'Bastos',
    index: 3,
    accentKey: 'moss',
    glyph: 'bastos',
    cards: [
      {
        mark: 'As',
        name: 'As de Bastos',
        effect:
          'Hechizo: lanzas un hechizo que te mueve 3 casillas extra.',
      },
      {
        mark: '2',
        name: '2 de Bastos',
        effect: 'Tu próximo D20 en combate cuenta como 20 automático.',
      },
      {
        mark: '3',
        name: '3 de Bastos',
        effect:
          'Hechizo: teletransportas a cualquier casilla de Descanso.',
      },
      {
        mark: '4',
        name: '4 de Bastos',
        effect:
          'Hechizo: creas un clon; el enemigo ataca al clon primero.',
      },
      {
        mark: '5',
        name: '5 de Bastos',
        effect: 'Recuperas todos tus escudos faltantes.',
      },
      {
        mark: '6',
        name: '6 de Bastos',
        effect:
          'Descubres un atajo: avanzas 1 casilla sin pagar renta al caer en territorio enemigo.',
      },
      {
        mark: '7',
        name: '7 de Bastos',
        effect:
          'Hechizo: maldices una propiedad; su renta se reduce a 0 por 2 turnos.',
      },
      {
        mark: '8',
        name: '8 de Bastos',
        effect: 'Hechizo: lanzas una bola de fuego; 2 PS a todos.',
      },
      {
        mark: '9',
        name: '9 de Bastos',
        effect:
          'Hechizo: tu magia te protege; ignoras el próximo daño recibido.',
      },
      {
        mark: '10',
        name: '10 de Bastos',
        effect:
          'Hechizo: pacto de sangre; gasta la mitad de tu vida por 400 de oro.',
      },
      {
        mark: 'Rey',
        name: 'Rey de Bastos',
        effect: 'Lanzas el dado del próximo jugador.',
      },
      {
        mark: 'Caballero',
        name: 'Caballero de Bastos',
        effect: 'Pasas a la salida directamente.',
      },
      {
        mark: 'Sota',
        name: 'Sota de Bastos',
        effect: 'Sube tu capacidad de PM en +2.',
      },
      {
        mark: 'Reina',
        name: 'Reina de Bastos',
        effect: 'Robas todos los hechizos de los demás jugadores.',
      },
    ],
  },
  {
    id: 'oros',
    label: '4* Oros',
    name: 'Oros',
    index: 4,
    accentKey: 'gold',
    glyph: 'oros',
    cards: [
      {
        mark: 'As',
        name: 'As de Oros',
        effect: 'Ganas 50 de oro inmediato.',
      },
      {
        mark: '2',
        name: '2 de Oros',
        effect: 'Pagas la mitad de la próxima propiedad.',
      },
      {
        mark: '3',
        name: '3 de Oros',
        effect: 'Puedes vender un objeto por 200 de oro.',
      },
      {
        mark: '4',
        name: '4 de Oros',
        effect: 'Recibes el doble por pasar en la salida.',
      },
      {
        mark: '5',
        name: '5 de Oros',
        effect: 'El banco te regala 100 de oro.',
      },
      {
        mark: '6',
        name: '6 de Oros',
        effect: 'Cobras tres veces la renta de tu próximo territorio.',
      },
      {
        mark: '7',
        name: '7 de Oros',
        effect: 'Subasta: todos ofertan por una propiedad vacía.',
      },
      {
        mark: '8',
        name: '8 de Oros',
        effect: 'Obtienes 20 de oro de cada jugador.',
      },
      {
        mark: '9',
        name: '9 de Oros',
        effect:
          'Tus territorios generan +10 de oro extra permanentemente.',
      },
      {
        mark: '10',
        name: '10 de Oros',
        effect:
          'Obtienes el próximo territorio libre por delante (no castillos).',
      },
      {
        mark: 'Rey',
        name: 'Rey de Oros',
        effect:
          'Robas la mitad del oro de un jugador delante de ti. Hechizo: gastas 100 de oro y eliminas un jefe.',
      },
      {
        mark: 'Caballero',
        name: 'Caballero de Oros',
        effect: 'Hechizo: gastas 100 de oro y eliminas un jefe.',
      },
      {
        mark: 'Sota',
        name: 'Sota de Oros',
        effect: 'Intercambias tu oro con el de otro jugador.',
      },
      {
        mark: 'Reina',
        name: 'Reina de Oros',
        effect: 'Obtienes la última propiedad disponible en el tablero.',
      },
    ],
  },
  {
    id: 'espadas',
    label: '5* Espadas',
    name: 'Espadas',
    index: 5,
    accentKey: 'ember',
    glyph: 'espadas',
    cards: [
      {
        mark: 'As',
        name: 'As de Espadas',
        effect: 'Tu próximo ataque con D10 tiene +5 de daño.',
      },
      {
        mark: '2',
        name: '2 de Espadas',
        effect: 'Elige un jugador: ambos perdéis 1 PV.',
      },
      {
        mark: '3',
        name: '3 de Espadas',
        effect: 'Ignoras la próxima trampa de una Mazmorra.',
      },
      {
        mark: '4',
        name: '4 de Espadas',
        effect: 'El próximo ataque tiene robo de vida.',
      },
      {
        mark: '5',
        name: '5 de Espadas',
        effect: 'El próximo ataque tiene una oportunidad extra de ganar.',
      },
      {
        mark: '6',
        name: '6 de Espadas',
        effect: 'Puedes escapar de un enfrentamiento.',
      },
      {
        mark: '7',
        name: '7 de Espadas',
        effect: 'Ganas directamente un combate, pero pierdes 1 PV.',
      },
      {
        mark: '8',
        name: '8 de Espadas',
        effect:
          'Misión: si ganas el próximo combate, ganas 100 de oro.',
      },
      {
        mark: '9',
        name: '9 de Espadas',
        effect:
          'Hechizo «lluvia de agujas»: al que se le lance este hechizo pierde 1 PV por turno durante 4 turnos.',
      },
      {
        mark: '10',
        name: '10 de Espadas',
        effect: '+D6 en el próximo combate.',
      },
      {
        mark: 'Rey',
        name: 'Rey de Espadas',
        effect: 'Eliminas la mitad de PV de un jefe.',
      },
      {
        mark: 'Caballero',
        name: 'Caballero de Espadas',
        effect: 'Robas todas las armas del jugador que tienes enfrente.',
      },
      {
        mark: 'Sota',
        name: 'Sota de Espadas',
        effect: 'Intercambias un arma por todos tus PV.',
      },
      {
        mark: 'Reina',
        name: 'Reina de Espadas',
        effect: 'Ganas +2 al ataque permanente hasta perder un combate.',
      },
    ],
  },
];

export const TAROT_CARD_COUNT = TAROT_CATEGORIES.reduce(
  (total, category) => total + category.cards.length,
  0,
);

export function isTarotCategoryId(value: unknown): value is TarotCategoryId {
  return (
    typeof value === 'string' &&
    TAROT_CATEGORIES.some((category) => category.id === value)
  );
}

export function getTarotCategory(id: TarotCategoryId): TarotCategory {
  return (
    TAROT_CATEGORIES.find((category) => category.id === id) ??
    TAROT_CATEGORIES[0]
  );
}
