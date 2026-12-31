import { ACCENTS } from './accents';
import type { CounterAccent } from './types';

export type AccentKey = keyof typeof ACCENTS;

export type PropertyGlyphName =
  | 'cemetery'
  | 'fountain'
  | 'farm'
  | 'mushrooms'
  | 'crown'
  | 'bridge'
  | 'river'
  | 'ruins'
  | 'mountains'
  | 'forest';

export const PROPERTY_IDS = [
  'cementerio',
  'fuente-de-la-diosa',
  'granja',
  'tierra-de-hongos',
  'mano-del-rey-muerto',
  'puente-de-los-acertijos',
  'rio',
  'ruinas',
  'montanas',
  'bosques',
] as const;

export type PropertyId = (typeof PROPERTY_IDS)[number];

/** Resultado de una tirada de dado dentro de una propiedad. */
export interface RollOutcome {
  /** Rango o condición: "1-8", "9-10", "Pares", "Impares", etc. */
  roll: string;
  text: string;
}

/** Efecto agrupado por rol: Dueño, Rivales, Otros jugadores... */
export interface EffectRow {
  label: string;
  text?: string;
  outcomes?: RollOutcome[];
}

/** Bloques con los que se da formato a la descripción de una propiedad. */
export type PropertyBlock =
  | { type: 'text'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'rows'; rows: EffectRow[] }
  | { type: 'bullets'; items: string[] }
  | { type: 'callout'; text: string };

export interface Property {
  id: PropertyId;
  /** Título en mayúsculas, tal como aparece en el menú y en la barra. */
  name: string;
  /** Subtítulo opcional (por ejemplo, "Recolección silvestre"). */
  tagline?: string;
  /** Número de casillas de este tipo en el tablero, cuando el usuario lo indicó. */
  copies?: number;
  /** Impuesto en oro. `undefined` cuando la propiedad no cobra impuesto. */
  tax?: number;
  accentKey: AccentKey;
  glyph: PropertyGlyphName;
  blocks: PropertyBlock[];
}

/**
 * Las diez propiedades de la mazmorra, en el orden en que las describió el
 * usuario. Se incluye MONTAÑAS, que llegó con su descripción completa aunque
 * no aparecía en la primera lista.
 */
export const PROPERTIES: Property[] = [
  {
    id: 'cementerio',
    name: 'CEMENTERIO',
    copies: 1,
    accentKey: 'stone',
    glyph: 'cemetery',
    blocks: [
      {
        type: 'text',
        text: 'Cada vez que derrotas a un esbirro, se van acumulando puntos. Por cada punto obtienes +10 de oro adicional en la Salida.',
      },
      { type: 'heading', text: 'Susto fantasmal' },
      {
        type: 'text',
        text: 'Si un jugador enemigo no paga impuestos en esta propiedad, su próximo turno irá en reversa.',
      },
    ],
  },
  {
    id: 'fuente-de-la-diosa',
    name: 'FUENTE DE LA DIOSA',
    copies: 1,
    tax: 20,
    accentKey: 'tide',
    glyph: 'fountain',
    blocks: [
      {
        type: 'text',
        text: 'Cualquier jugador puede restaurar salud lanzando una moneda a la fuente.',
      },
      {
        type: 'rows',
        rows: [
          { label: 'Propietario', text: 'La mitad de la salud máxima.' },
          { label: 'Rivales', text: '2 puntos de salud.' },
        ],
      },
    ],
  },
  {
    id: 'granja',
    name: 'GRANJA',
    copies: 2,
    tax: 0,
    accentKey: 'gold',
    glyph: 'farm',
    blocks: [
      {
        type: 'bullets',
        items: [
          'El dueño gana +5 de oro al pasar por la Salida.',
          'Si compras territorios a los lados de la Granja, sumas +5 de oro.',
          'Si tienes ambas granjas, se duplica.',
          'Máximo de oro otorgable: +60 de oro.',
        ],
      },
    ],
  },
  {
    id: 'tierra-de-hongos',
    name: 'TIERRA DE HONGOS',
    copies: 1,
    tax: 0,
    accentKey: 'violet',
    glyph: 'mushrooms',
    blocks: [
      {
        type: 'text',
        text: 'En esta propiedad no se cobran impuestos, pero siempre habrá esporas:',
      },
      {
        type: 'rows',
        rows: [
          {
            label: 'Dueño',
            text: 'Tira D10:',
            outcomes: [
              { roll: '1-8', text: 'Te curas 3 PV.' },
              { roll: '9-10', text: 'Pierdes 1 PV.' },
            ],
          },
          {
            label: 'Otros jugadores',
            text: 'Tira D10:',
            outcomes: [
              { roll: '1-8', text: 'Pierdes 3 PV.' },
              { roll: '9-10', text: 'Te curas 1 PV.' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'mano-del-rey-muerto',
    name: 'MANO DEL REY MUERTO',
    copies: 1,
    tax: 0,
    accentKey: 'ember',
    glyph: 'crown',
    blocks: [
      {
        type: 'text',
        text: 'El dueño tiene +2 al dado de ataque (D12) en batallas.',
      },
      { type: 'text', text: 'Los rivales que caigan pelean contra el Guardián.' },
      { type: 'heading', text: 'Corona Usurpada' },
      {
        type: 'text',
        text: 'Si otro jugador pierde contra el Guardián en combate en esta casilla, puede robar un objeto equipado de ese jugador.',
      },
      {
        type: 'callout',
        text: 'Para comprar este hexágono, debes ganar al Guardián.',
      },
    ],
  },
  {
    id: 'puente-de-los-acertijos',
    name: 'PUENTE DE LOS ACERTIJOS',
    tax: 30,
    accentKey: 'gold',
    glyph: 'bridge',
    blocks: [
      {
        type: 'text',
        text: 'Cada que caes en esta casilla debes responder un acertijo del troll (3 oportunidades). Si erras el acertijo, recibes 4 de daño.',
      },
      {
        type: 'callout',
        text: 'Solo se pueden adquirir los puentes con misiones específicas.',
      },
      {
        type: 'text',
        text: 'El dueño gana +10 de oro extra por Salida por cada territorio que posea, y el funcionamiento del puente sigue siendo el mismo para los rivales.',
      },
    ],
  },
  {
    id: 'rio',
    name: 'RÍO',
    tax: 20,
    accentKey: 'tide',
    glyph: 'river',
    blocks: [
      {
        type: 'rows',
        rows: [
          {
            label: 'Dueño',
            text: 'Puede pescar 1 vez por turno. Tira D6:',
            outcomes: [{ roll: '5-6', text: 'Gana 30 de oro.' }],
          },
          {
            label: 'Rivales',
            text: 'Los rivales que caigan tiran D6:',
            outcomes: [
              {
                roll: '1-2',
                text: 'Se los lleva la corriente y pierden 1 turno.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'ruinas',
    name: 'RUINAS',
    tax: 0,
    accentKey: 'stone',
    glyph: 'ruins',
    blocks: [
      {
        type: 'text',
        text: 'Se encuentran cartas adicionales. No se pagan impuestos.',
      },
      { type: 'heading', text: 'Efecto de las ruinas' },
      {
        type: 'rows',
        rows: [
          {
            label: 'Dueño',
            text: 'Lanza D10:',
            outcomes: [{ roll: 'Pares', text: 'Obtienes un objeto.' }],
          },
          {
            label: 'Rivales',
            text: 'Lanza D10:',
            outcomes: [{ roll: 'Impares', text: 'Robas una trampa.' }],
          },
        ],
      },
    ],
  },
  {
    id: 'montanas',
    name: 'MONTAÑAS',
    tax: 20,
    accentKey: 'ember',
    glyph: 'mountains',
    blocks: [
      {
        type: 'text',
        text: 'Siempre habrá un NPC hostil. Para adquirir la propiedad debes superar al NPC y será tu aliado en la casilla de montañas.',
      },
      {
        type: 'text',
        text: 'Los rivales que caigan en la casilla de montañas tienen varias opciones:',
      },
      {
        type: 'bullets',
        items: [
          'Pagar el impuesto y pasar normalmente.',
          'Tratar de pasar sin pagar y luchar con el NPC.',
          'Perder el próximo turno y rodear la montaña.',
        ],
      },
      { type: 'heading', text: 'Efecto de montaña mina de oro' },
      {
        type: 'rows',
        rows: [
          {
            label: 'Dueño',
            text: 'Lanza D10:',
            outcomes: [
              { roll: '2-10', text: 'Ganas 40 de oro.' },
              { roll: '1', text: 'Pierdes 1 de vida.' },
            ],
          },
          {
            label: 'Rivales',
            text: 'Lanza D10:',
            outcomes: [
              { roll: '1', text: 'Ganas 40 de oro.' },
              { roll: '2-10', text: 'Pierdes 1 de vida.' },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'bosques',
    name: 'BOSQUES',
    tagline: 'Recolección silvestre',
    tax: 15,
    accentKey: 'moss',
    glyph: 'forest',
    blocks: [
      {
        type: 'rows',
        rows: [
          {
            label: 'Dueño',
            text: 'Cada vez que caes en tu bosque, puedes recolectar recursos. Lanza 1D6:',
            outcomes: [
              {
                roll: '1-2',
                text: 'Encuentras hierbas medicinales. Recuperas 2 PS.',
              },
              {
                roll: '3-4',
                text: 'Encuentras materiales valiosos. Ganas 20 de oro.',
              },
              {
                roll: '5-6',
                text: 'Encuentras un tesoro oculto. Robas 1 carta de objeto común.',
              },
            ],
          },
          {
            label: 'Rivales',
            text: 'Cuando otro jugador cae en el bosque, puede lanzar 1D6 para buscar recursos: con un resultado de 5-6 obtiene 10 de oro.',
          },
        ],
      },
    ],
  },
];

export function isPropertyId(value: unknown): value is PropertyId {
  return (
    typeof value === 'string' &&
    (PROPERTY_IDS as readonly string[]).includes(value)
  );
}

export function getProperty(id: PropertyId | null): Property | null {
  if (!id) return null;
  return PROPERTIES.find((property) => property.id === id) ?? null;
}

export function getPropertyAccent(property: Property): CounterAccent {
  return ACCENTS[property.accentKey];
}

/** Línea corta con impuesto y copias, usada en el menú desplegable. */
export function propertyMeta(property: Property): string {
  const parts: string[] = [];
  parts.push(
    property.tax === undefined ? 'Sin impuesto' : `Impuesto ${property.tax}`,
  );
  if (property.copies !== undefined) {
    parts.push(`×${property.copies}`);
  }
  return parts.join(' · ');
}
