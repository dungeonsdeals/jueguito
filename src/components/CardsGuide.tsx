import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

import { ACCENTS } from '../accents';
import { fonts, withAlpha } from '../theme';
import type { CounterAccent } from '../types';

const GOLD = ACCENTS.gold;
const TIDE = ACCENTS.tide;
const MOSS = ACCENTS.moss;
const EMBER = ACCENTS.ember;
const STEEL = '#C9D3DD';
/** Azul propio del icono de puntos de conjuro. */
const SPELL_BLUE = '#3E7FDB';
const SPELL_BLUE_BRIGHT = '#A9CCFF';
const INK_DARK = '#2A1A08';

type CardTypeId =
  | 'hechizos'
  | 'objetos'
  | 'tesoros'
  | 'trampas'
  | 'fogata'
  | 'misiones'
  | 'territorios';

type SecondaryTypeId = 'personajes' | 'jefes' | 'esbirros';

const CARD_TYPES: { type: CardTypeId; label: string; hint: string }[] = [
  { type: 'hechizos', label: 'Hechizos', hint: 'Puntos de conjuro' },
  { type: 'objetos', label: 'Objetos', hint: 'Espacios libres' },
  { type: 'tesoros', label: 'Tesoros', hint: 'Carta principal' },
  { type: 'trampas', label: 'Trampas', hint: 'Trampa de oso' },
  { type: 'fogata', label: 'Fogata', hint: 'Lanzar moneda' },
  { type: 'misiones', label: 'Misiones', hint: 'Se adquieren en ciudades' },
  { type: 'territorios', label: 'Territorios', hint: 'Indican su precio' },
];

const SECONDARY_TYPES: { type: SecondaryTypeId; label: string }[] = [
  { type: 'personajes', label: 'Personajes' },
  { type: 'jefes', label: 'Jefes' },
  { type: 'esbirros', label: 'Esbirros' },
];

const SLOT_ROWS: { spaces: number; hint: string }[] = [
  { spaces: 0, hint: 'Todas blancas' },
  { spaces: 1, hint: 'Dos blancas y una gris' },
  { spaces: 2, hint: 'Una blanca y dos grises' },
  { spaces: 3, hint: 'Todas grises' },
];

function Diamond({ color, size = 6 }: { color: string; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 12 12">
      <Path d="M6 0.8 L11.2 6 L6 11.2 L0.8 6 Z" fill={color} />
    </Svg>
  );
}

function Term({ children }: { children: React.ReactNode }) {
  return <Text style={styles.term}>{children}</Text>;
}

function CardsGlyph() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 32 32">
      {/* Carta trasera */}
      <Path
        d="M14 3.6 H26 C27.1 3.6 28 4.5 28 5.6 V21.8 H14 Z"
        fill="#2A1E0E"
        stroke={GOLD.edgeBright}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <Path
        d="M21 8.6 L23 11 L21 13.4 L19 11 Z"
        fill={GOLD.titleSoft}
        fillOpacity="0.65"
      />
      {/* Carta delantera */}
      <Path
        d="M6 9 H18 C19.1 9 20 9.9 20 11 V26.4 C20 27.5 19.1 28.4 18 28.4 H6 C4.9 28.4 4 27.5 4 26.4 V11 C4 9.9 4.9 9 6 9 Z"
        fill="#4C3719"
        stroke={GOLD.title}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <Path
        d="M12 13.6 L15.4 18.4 L12 23.2 L8.6 18.4 Z"
        fill={GOLD.title}
        stroke={INK_DARK}
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <Path
        d="M8.4 25.4 H15.6"
        fill="none"
        stroke={GOLD.titleSoft}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Insignia circular de «Cartas» (lista de Jugabilidad y cabecera del detalle). */
export function CardsBadge({ large = false }: { large?: boolean }) {
  return (
    <View
      style={[
        styles.badge,
        large && styles.badgeLarge,
        {
          backgroundColor: GOLD.bannerTop,
          borderColor: GOLD.edge,
          shadowColor: GOLD.glow,
        },
      ]}
    >
      <View style={large ? styles.badgeGlyphLarge : styles.badgeGlyph}>
        <CardsGlyph />
      </View>
    </View>
  );
}

/** Iconos de los siete tipos de carta principal. */
function TypeGlyph({
  type,
  color,
  accent,
}: {
  type: CardTypeId;
  color: string;
  accent: CounterAccent;
}) {
  if (type === 'hechizos') {
    return (
      <Svg width="100%" height="100%" viewBox="0 0 24 24">
        <Path
          d="M9.6 2.8 L11.6 8.2 L17 10.2 L11.6 12.2 L9.6 17.6 L7.6 12.2 L2.2 10.2 L7.6 8.2 Z"
          fill={color}
          stroke={INK_DARK}
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <Path
          d="M17.6 13.2 L18.7 15.9 L21.4 17 L18.7 18.1 L17.6 20.8 L16.5 18.1 L13.8 17 L16.5 15.9 Z"
          fill={accent.edgeBright}
          stroke={INK_DARK}
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
      </Svg>
    );
  }

  if (type === 'objetos') {
    return (
      <Svg width="100%" height="100%" viewBox="0 0 24 24">
        <Path
          d="M9 4 H15 V6.6 L14 8.4 V10.4 L19 17.4 C19.8 18.7 18.9 20.4 17.3 20.4 H6.7 C5.1 20.4 4.2 18.7 5 17.4 L10 10.4 V8.4 L9 6.6 Z"
          fill={color}
          stroke={INK_DARK}
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <Path
          d="M8.2 16.2 C10.2 15 13.8 15 15.8 16.2 L17.2 18.4 C17.6 19.1 17.2 19.8 16.3 19.8 H7.7 C6.8 19.8 6.4 19.1 6.8 18.4 Z"
          fill={accent.edgeBright}
          fillOpacity="0.72"
        />
        <Path
          d="M8.4 3.6 H15.6"
          fill="none"
          stroke={color}
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </Svg>
    );
  }

  if (type === 'tesoros') {
    return (
      <Svg width="100%" height="100%" viewBox="0 0 24 24">
        <Path
          d="M7 4.4 H17 L21 9.4 L12 20.4 L3 9.4 Z"
          fill={color}
          stroke={INK_DARK}
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <Path
          d="M3.5 9.4 H20.5 M7.2 4.8 L9.4 9.4 L12 20.2 L14.6 9.4 L16.8 4.8 M9.4 9.4 H14.6"
          fill="none"
          stroke={INK_DARK}
          strokeOpacity="0.55"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
      </Svg>
    );
  }

  if (type === 'trampas') {
    return (
      <Svg width="100%" height="100%" viewBox="0 0 24 24">
        <Path
          d="M3.4 12 L6.4 5.8 L8.8 9 L12 3.8 L15.2 9 L17.6 5.8 L20.6 12 L17.6 18.2 L15.2 15 L12 20.2 L8.8 15 L6.4 18.2 Z"
          fill="none"
          stroke={accent.edgeBright}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <Circle cx="12" cy="12" r="3.2" fill={color} stroke={INK_DARK} strokeWidth="1" />
        <Circle cx="12" cy="12" r="1.1" fill={INK_DARK} fillOpacity="0.6" />
      </Svg>
    );
  }

  if (type === 'fogata') {
    return (
      <Svg width="100%" height="100%" viewBox="0 0 24 24">
        <Path
          d="M12.6 2.6 C13.4 6 17.4 7.8 17.6 12.6 C17.8 16.6 15.2 19.6 12 19.6 C8.8 19.6 6.2 16.6 6.4 12.6 C6.6 9.8 8.6 8.8 9.4 6.4 C10.6 8 11 9.4 11.2 10.8 C12.2 8.8 12.8 5.4 12.6 2.6 Z"
          fill={color}
          stroke={INK_DARK}
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <Path
          d="M12 19 C10 17.8 9.6 15.6 10.8 14 C11.4 13.2 12.2 12.6 12.4 11.6 C13.8 13.2 14.6 15 14.2 16.8 C14 18 13.2 18.8 12 19 Z"
          fill={accent.edgeBright}
          fillOpacity="0.82"
        />
        <Path
          d="M5.2 21.2 H18.8"
          fill="none"
          stroke={accent.titleSoft}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </Svg>
    );
  }

  if (type === 'misiones') {
    return (
      <Svg width="100%" height="100%" viewBox="0 0 24 24">
        <Path
          d="M7.6 4.4 H17.6 V19.6 H7.6 Z"
          fill={color}
          stroke={INK_DARK}
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <Path
          d="M4.8 4.4 H8.2 V7.6 H4.8 Z M15.8 16.4 H19.2 V19.6 H15.8 Z"
          fill={accent.edgeBright}
          stroke={INK_DARK}
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <Path
          d="M10.2 9.4 H15.2 M10.2 12.2 H15.2 M10.2 15 H13.4"
          fill="none"
          stroke={INK_DARK}
          strokeOpacity="0.6"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </Svg>
    );
  }

  // Territorios: banderín sobre un mástil.
  return (
    <Svg width="100%" height="100%" viewBox="0 0 24 24">
      <Path
        d="M6.2 3.8 V20.6"
        fill="none"
        stroke={accent.titleSoft}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <Path
        d="M6.2 5 H19 L16.2 9 L19 13 H6.2 Z"
        fill={color}
        stroke={INK_DARK}
        strokeWidth="1.05"
        strokeLinejoin="round"
      />
      <Circle cx="6.2" cy="3.2" r="1.5" fill={accent.edgeBright} stroke={INK_DARK} strokeWidth="0.8" />
      <Path
        d="M6.2 19.4 H11.4"
        fill="none"
        stroke={accent.edgeBright}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Iconos de las tres clases de carta secundaria. */
function SecondaryGlyph({
  type,
  color,
  accent,
}: {
  type: SecondaryTypeId;
  color: string;
  accent: CounterAccent;
}) {
  if (type === 'jefes') {
    return (
      <Svg width="100%" height="100%" viewBox="0 0 24 24">
        <Path
          d="M4.6 17.4 L3.4 8.4 L8.2 11.6 L12 5.8 L15.8 11.6 L20.6 8.4 L19.4 17.4 Z"
          fill={color}
          stroke={INK_DARK}
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <Path
          d="M5 17.4 H19 V20 H5 Z"
          fill={color}
          stroke={INK_DARK}
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <Circle cx="8" cy="14.8" r="0.85" fill={accent.edgeBright} />
        <Circle cx="12" cy="15.2" r="0.95" fill={accent.edgeBright} />
        <Circle cx="16" cy="14.8" r="0.85" fill={accent.edgeBright} />
      </Svg>
    );
  }

  if (type === 'esbirros') {
    return (
      <Svg width="100%" height="100%" viewBox="0 0 24 24">
        <Path
          d="M8 7.2 L5 3.6 L10 5.4 Z M16 7.2 L19 3.6 L14 5.4 Z"
          fill={accent.edgeBright}
          stroke={INK_DARK}
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        <Path
          d="M12 5.8 C15.8 5.8 18.8 8.8 18.8 12.6 C18.8 16.6 15.8 20.4 12 20.4 C8.2 20.4 5.2 16.6 5.2 12.6 C5.2 8.8 8.2 5.8 12 5.8 Z"
          fill={color}
          stroke={INK_DARK}
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <Circle cx="9.6" cy="12" r="1.5" fill={INK_DARK} />
        <Circle cx="14.4" cy="12" r="1.5" fill={INK_DARK} />
        <Path
          d="M10.2 16.6 V18.2 M13.8 16.6 V18.2 M10.2 16.6 H13.8"
          fill="none"
          stroke={INK_DARK}
          strokeWidth="1"
          strokeLinecap="round"
        />
      </Svg>
    );
  }

  // Personajes: caballero con yelmo.
  return (
    <Svg width="100%" height="100%" viewBox="0 0 24 24">
      <Path
        d="M8 8.2 C8 5.4 9.8 3.6 12 3.6 C14.2 3.6 16 5.4 16 8.2 V10.4 H8 Z"
        fill={color}
        stroke={INK_DARK}
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <Path
        d="M9.6 10.4 V12.4 M14.4 10.4 V12.4 M8.6 8.4 H15.4"
        fill="none"
        stroke={INK_DARK}
        strokeWidth="1"
        strokeLinecap="round"
      />
      <Path
        d="M4.6 20.6 C4.9 16.2 7.8 13.8 12 13.8 C16.2 13.8 19.1 16.2 19.4 20.6 Z"
        fill={color}
        stroke={INK_DARK}
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <Path
        d="M12 3.6 C12.6 2 14 1.6 15.2 2.2 C14.6 3.2 13.6 3.8 12.6 4"
        fill={accent.edgeBright}
        stroke={INK_DARK}
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Punto de conjuro: icono azul redondeado con un número dentro. */
function SpellCostBadge({ value }: { value: string }) {
  return (
    <View style={styles.spellBadge} testID="cards-spell-cost-icon">
      <Text
        style={styles.spellBadgeText}
        testID="cards-spell-cost-number"
        maxFontSizeMultiplier={1.05}
      >
        {value}
      </Text>
    </View>
  );
}

/**
 * Tres mini cartas en blanco: las blancas son espacios libres y las grises
 * los espacios que ocupa la carta (0 a 3).
 */
function MiniCards({
  spaces,
  small = false,
}: {
  spaces: number;
  small?: boolean;
}) {
  const width = small ? 8 : 11;
  const height = small ? 11.5 : 16;
  const grayCount = spaces;
  const whiteCount = 3 - grayCount;

  return (
    <View
      style={[styles.miniCards, { gap: small ? 1.6 : 2.4 }]}
      testID={small ? undefined : `cards-slots-icon-${spaces}`}
      accessibilityLabel={
        small
          ? undefined
          : `${spaces} ${spaces === 1 ? 'espacio' : 'espacios'}: ${whiteCount} ${
              whiteCount === 1 ? 'blanca' : 'blancas'
            } y ${grayCount} ${grayCount === 1 ? 'gris' : 'grises'}`
      }
    >
      {[0, 1, 2].map((index) => {
        const gray = index >= 3 - spaces;
        return (
          <View
            key={index}
            style={[
              styles.miniCard,
              {
                width,
                height,
                borderRadius: small ? 2 : 2.6,
              },
              gray ? styles.miniCardGray : styles.miniCardWhite,
            ]}
          />
        );
      })}
    </View>
  );
}

/** Trampa de oso con el número de chances de evitarla. */
function BearTrapGraphic({
  width,
  height,
  accent,
}: {
  width: number;
  height: number;
  accent: CounterAccent;
}) {
  return (
    <Svg width={width} height={height} viewBox="0 0 48 40">
      {/* Mandíbula superior con dientes */}
      <Path
        d="M5 20 L8.5 10 L12 14.5 L16 6.5 L19.5 11.5 L24 5 L28.5 11.5 L32 6.5 L36 14.5 L39.5 10 L43 20"
        fill="none"
        stroke={STEEL}
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {/* Mandíbula inferior con dientes */}
      <Path
        d="M5 20 L8.5 30 L12 25.5 L16 33.5 L19.5 28.5 L24 35 L28.5 28.5 L32 33.5 L36 25.5 L39.5 30 L43 20"
        fill="none"
        stroke={STEEL}
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {/* Platillo central donde va el número */}
      <Circle
        cx="24"
        cy="20"
        r="9.2"
        fill="#261C10"
        stroke={accent.title}
        strokeWidth="1.9"
      />
      <Circle
        cx="24"
        cy="20"
        r="6.4"
        fill="none"
        stroke={accent.edgeBright}
        strokeOpacity="0.45"
        strokeWidth="0.9"
      />
      <Circle cx="5" cy="20" r="2.3" fill={STEEL} stroke={INK_DARK} strokeWidth="0.8" />
      <Circle cx="43" cy="20" r="2.3" fill={STEEL} stroke={INK_DARK} strokeWidth="0.8" />
    </Svg>
  );
}

function BearTrapBadge({ value }: { value: string }) {
  return (
    <View
      style={styles.trapBadge}
      testID="cards-bear-trap"
      accessibilityLabel={`Trampa de oso con ${value} dentro`}
    >
      <BearTrapGraphic width={44} height={37} accent={GOLD} />
      <View style={styles.trapNumberWrap} pointerEvents="none">
        <Text style={styles.trapNumber} maxFontSizeMultiplier={1.05}>
          {value}
        </Text>
      </View>
    </View>
  );
}

function CoinIcon({ size = 26 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 32 32">
      <Circle
        cx="16"
        cy="16"
        r="13.2"
        fill="#3E2D12"
        stroke="#E8B954"
        strokeWidth="2.1"
      />
      <Circle
        cx="16"
        cy="16"
        r="9.4"
        fill="none"
        stroke="#F7E0A4"
        strokeOpacity="0.55"
        strokeWidth="1.3"
      />
      <Path d="M16 8.6 L19.4 12 L16 15.4 L12.6 12 Z" fill="#F7E0A4" />
      <Path
        d="M16 16.6 L19.4 20 L16 23.4 L12.6 20 Z"
        fill="#F7E0A4"
        fillOpacity="0.55"
      />
    </Svg>
  );
}

function RangeArrow({
  direction,
  size = 19,
}: {
  direction: 'left' | 'right';
  size?: number;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d={
          direction === 'right'
            ? 'M4 12 H19 M13 6 L19.6 12 L13 18'
            : 'M20 12 H5 M11 6 L4.4 12 L11 18'
        }
        fill="none"
        stroke={GOLD.title}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Rombo de rango: número de casillas que tiene efecto la carta. */
function RangeDiamond({ value, size = 32 }: { value: string; size?: number }) {
  return (
    <View
      style={[styles.rangeShape, { width: size, height: size }]}
      testID="cards-range-diamond"
      accessibilityLabel={`Rango de ${value} casillas`}
    >
      <Svg width={size} height={size} viewBox="0 0 32 32">
        <Path
          d="M16 2 L30 16 L16 30 L2 16 Z"
          fill="#211809"
          stroke={GOLD.title}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <Path
          d="M16 6.4 L25.6 16 L16 25.6 L6.4 16 Z"
          fill="none"
          stroke={GOLD.edge}
          strokeOpacity="0.55"
          strokeWidth="1"
        />
      </Svg>
      <View style={styles.rangeNumberWrap} pointerEvents="none">
        <Text
          style={[styles.rangeNumber, { fontSize: size * 0.4 }]}
          maxFontSizeMultiplier={1.05}
        >
          {value}
        </Text>
      </View>
    </View>
  );
}

/** Círculo de rango: la carta no tiene límite de casillas. */
function RangeCircle({ size = 30 }: { size?: number }) {
  return (
    <View
      style={[styles.rangeShape, { width: size, height: size }]}
      testID="cards-range-circle"
      accessibilityLabel="Sin límite de casillas"
    >
      <Svg width={size} height={size} viewBox="0 0 32 32">
        <Circle
          cx="16"
          cy="16"
          r="13.4"
          fill="#211809"
          stroke={GOLD.title}
          strokeWidth="2.4"
        />
        <Circle
          cx="16"
          cy="16"
          r="9.6"
          fill="none"
          stroke={GOLD.edge}
          strokeOpacity="0.5"
          strokeWidth="1"
        />
      </Svg>
    </View>
  );
}

function SectionHeading({
  text,
  accent,
}: {
  text: string;
  accent: CounterAccent;
}) {
  return (
    <View style={styles.sectionHeadingRow}>
      <Diamond color={accent.titleSoft} size={7} />
      <Text style={[styles.sectionHeading, { color: accent.title }]}>
        {text}
      </Text>
      <Diamond color={accent.titleSoft} size={7} />
    </View>
  );
}

function ElementCard({
  testID,
  icon,
  title,
  children,
}: {
  testID: string;
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <View testID={testID} style={styles.elementCard}>
      <View style={styles.elementHeader}>
        <View style={styles.elementIconBox}>{icon}</View>
        <Text style={styles.elementTitle} maxFontSizeMultiplier={1.1}>
          {title}
        </Text>
      </View>
      <View style={styles.elementBody}>{children}</View>
    </View>
  );
}

interface CardsGuideProps {
  onBack: () => void;
}

/**
 * Detalle de «Jugabilidad → Cartas»: cartas principales con sus elementos
 * (puntos de conjuro, espacios libres, trampas, rango y dirección, fogata,
 * misiones y territorios) y cartas secundarias.
 */
export function CardsGuide({ onBack }: CardsGuideProps) {
  return (
    <>
      <View style={styles.hero} testID="cards-detail">
        <CardsBadge large />
        <View style={styles.eyebrowRow}>
          <Diamond color={GOLD.titleSoft} size={5} />
          <Text style={[styles.eyebrow, { color: GOLD.titleSoft }]}>
            JUGABILIDAD
          </Text>
          <Diamond color={GOLD.titleSoft} size={5} />
        </View>
        <Text
          style={styles.title}
          testID="cards-title"
          accessibilityRole="header"
          maxFontSizeMultiplier={1.08}
        >
          Cartas
        </Text>
        <Text style={styles.sub}>PRINCIPALES Y SECUNDARIAS</Text>
      </View>

      <View
        testID="cards-section-principales"
        style={[
          styles.sectionCard,
          {
            borderColor: withAlpha(GOLD.border, 0.72),
            backgroundColor: 'rgba(11, 15, 12, 0.8)',
          },
        ]}
      >
        <SectionHeading text="PRINCIPALES" accent={GOLD} />
        <Text style={styles.intro}>Las cartas principales son:</Text>

        <View style={styles.typeGrid}>
          {CARD_TYPES.map((item, index) => (
            <View
              key={item.type}
              testID={`cards-type-${item.type}`}
              style={[
                styles.typeTile,
                {
                  borderColor: withAlpha(GOLD.border, 0.5),
                  backgroundColor: withAlpha(GOLD.crestBottom, 0.55),
                },
                index === CARD_TYPES.length - 1 && styles.typeTileWide,
              ]}
            >
              <View
                style={[
                  styles.typeGlyphBox,
                  {
                    borderColor: withAlpha(GOLD.edge, 0.55),
                    backgroundColor: withAlpha(GOLD.bannerTop, 0.72),
                  },
                ]}
              >
                <TypeGlyph type={item.type} color={GOLD.title} accent={GOLD} />
              </View>
              <View style={styles.typeTextBlock}>
                <Text
                  style={styles.typeName}
                  numberOfLines={1}
                  maxFontSizeMultiplier={1.08}
                >
                  {item.label.toUpperCase()}
                </Text>
                <Text
                  style={styles.typeHint}
                  numberOfLines={2}
                  maxFontSizeMultiplier={1.05}
                >
                  {item.hint}
                </Text>
              </View>
            </View>
          ))}
        </View>
      </View>

      <View
        testID="cards-section-elementos"
        style={[
          styles.sectionCard,
          {
            borderColor: withAlpha(GOLD.border, 0.72),
            backgroundColor: 'rgba(11, 15, 12, 0.8)',
          },
        ]}
      >
        <SectionHeading
          text="ELEMENTOS DE LAS CARTAS PRINCIPALES"
          accent={GOLD}
        />
        <Text style={styles.intro}>
          Dentro de las cartas principales podemos ver ciertos elementos que
          describen sus funciones.
        </Text>

        <View style={styles.elements}>
          <ElementCard
            testID="cards-spell-cost"
            icon={<SpellCostBadge value="3" />}
            title="PUNTOS DE CONJURO"
          >
            <Text style={styles.elementText}>
              Los <Term>hechizos</Term> necesitan puntos de conjuro. El icono
              azul redondeado lleva dentro un número que indica cuántos puntos
              se necesitan (en el ejemplo, 3).
            </Text>
          </ElementCard>

          <ElementCard
            testID="cards-free-slots"
            icon={<MiniCards spaces={1} small />}
            title="ESPACIOS LIBRES"
          >
            <Text style={styles.elementText}>
              Los <Term>objetos</Term> y ciertas cartas necesitan espacios
              libres. Cada jugador cuenta con 5 espacios de carta. El icono son
              3 mini cartas en blanco, una al lado de la otra: las blancas son
              espacios libres y las grises, los espacios que ocupa la carta.
            </Text>
            <View style={styles.slotsTable}>
              {SLOT_ROWS.map((row) => (
                <View
                  key={row.spaces}
                  testID={`cards-slots-${row.spaces}`}
                  style={styles.slotRow}
                >
                  <View style={styles.slotRowCards}>
                    <MiniCards spaces={row.spaces} />
                  </View>
                  <Text style={styles.slotRowTitle} numberOfLines={1}>
                    {row.spaces} {row.spaces === 1 ? 'espacio' : 'espacios'}
                  </Text>
                  <Text style={styles.slotRowHint}>{row.hint}</Text>
                </View>
              ))}
            </View>
          </ElementCard>

          <ElementCard
            testID="cards-trap"
            icon={<BearTrapBadge value="3" />}
            title="TRAMPAS"
          >
            <Text style={styles.elementText}>
              Las cartas trampa llevan un icono de una trampa de oso con un
              número dentro. Ese número indica las chances que tiene un jugador
              para tratar de evitar la trampa (en el ejemplo, 3).
            </Text>
          </ElementCard>

          <ElementCard
            testID="cards-range"
            icon={<RangeDiamond value="3" size={30} />}
            title="DIRECCIÓN Y RANGO"
          >
            <Text style={styles.elementText}>
              Todas las cartas principales llevan un indicador de dirección y
              rango: un <Term>rombo</Term> con un número dentro indica la
              cantidad de casillas que tiene efecto la carta; un{' '}
              <Term>círculo</Term> indica que no tiene límite. Las flechas a la
              izquierda y a la derecha indican si se puede dirigir en una u
              otra dirección, o en ambas a la vez.
            </Text>

            <View style={styles.rangeExamples}>
              <View testID="cards-range-limited" style={styles.rangeExample}>
                <View style={styles.rangeVisual}>
                  <RangeArrow direction="left" />
                  <RangeDiamond value="3" />
                  <RangeArrow direction="right" />
                </View>
                <Text style={styles.rangeCaption}>
                  <Text style={styles.rangeCaptionStrong}>Rango 3</Text>
                  {'\n'}Ambas direcciones
                </Text>
              </View>

              <View testID="cards-range-unlimited" style={styles.rangeExample}>
                <View style={styles.rangeVisual}>
                  <RangeArrow direction="left" />
                  <RangeCircle />
                </View>
                <Text style={styles.rangeCaption}>
                  <Text style={styles.rangeCaptionStrong}>Sin límite</Text>
                  {'\n'}Una dirección
                </Text>
              </View>
            </View>
          </ElementCard>

          <ElementCard
            testID="cards-campfire"
            icon={<CoinIcon size={30} />}
            title="FOGATA"
          >
            <Text style={styles.elementText}>
              En las <Term>fogatas</Term> se lanza una moneda: dependiendo del
              lanzamiento sale una carta buena o una carta mala.
            </Text>
            <View style={styles.outcomeRow}>
              <CoinIcon size={26} />
              <Text style={styles.outcomeArrow} accessibilityElementsHidden>
                →
              </Text>
              <View
                style={[
                  styles.outcomeChip,
                  {
                    backgroundColor: withAlpha(MOSS.bannerTop, 0.92),
                    borderColor: MOSS.edge,
                  },
                ]}
              >
                <Text style={[styles.outcomeChipText, { color: MOSS.title }]}>
                  BUENA
                </Text>
              </View>
              <Text style={styles.outcomeOr}>o</Text>
              <View
                style={[
                  styles.outcomeChip,
                  {
                    backgroundColor: withAlpha(EMBER.bannerTop, 0.92),
                    borderColor: EMBER.edge,
                  },
                ]}
              >
                <Text style={[styles.outcomeChipText, { color: EMBER.title }]}>
                  MALA
                </Text>
              </View>
            </View>
          </ElementCard>

          <ElementCard
            testID="cards-missions"
            icon={<TypeGlyph type="misiones" color={GOLD.title} accent={GOLD} />}
            title="MISIONES"
          >
            <Text style={styles.elementText}>
              Las <Term>misiones</Term> se adquieren en las ciudades y se tienen
              que pasar sus condiciones para ganar simpatía.
            </Text>
          </ElementCard>

          <ElementCard
            testID="cards-territories"
            icon={
              <TypeGlyph type="territorios" color={GOLD.title} accent={GOLD} />
            }
            title="TERRITORIOS"
          >
            <Text style={styles.elementText}>
              Las cartas de <Term>territorios</Term> indican sus precios.
            </Text>
            <View style={styles.priceRow}>
              <CoinIcon size={20} />
              <Text style={styles.priceLabel}>PRECIO</Text>
            </View>
          </ElementCard>
        </View>
      </View>

      <View
        testID="cards-section-secundarias"
        style={[
          styles.sectionCard,
          {
            borderColor: withAlpha(TIDE.border, 0.72),
            backgroundColor: 'rgba(11, 15, 12, 0.8)',
          },
        ]}
      >
        <SectionHeading text="SECUNDARIAS" accent={TIDE} />
        <Text style={styles.intro}>
          Son las cartas que indican estadísticas y habilidades.
        </Text>

        <View style={styles.secondaryRow}>
          {SECONDARY_TYPES.map((item) => (
            <View
              key={item.type}
              testID={`cards-secondary-${item.type}`}
              style={[
                styles.secondaryTile,
                {
                  borderColor: withAlpha(TIDE.edge, 0.5),
                  backgroundColor: withAlpha(TIDE.crestBottom, 0.58),
                },
              ]}
            >
              <View style={styles.secondaryGlyphBox}>
                <SecondaryGlyph type={item.type} color={TIDE.title} accent={TIDE} />
              </View>
              <Text
                style={styles.secondaryName}
                numberOfLines={1}
                maxFontSizeMultiplier={1.05}
              >
                {item.label.toUpperCase()}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.secondaryChips}>
          <View
            style={[
              styles.secondaryChip,
              {
                borderColor: withAlpha(TIDE.edge, 0.55),
                backgroundColor: withAlpha(TIDE.crestTop, 0.7),
              },
            ]}
          >
            <Text style={[styles.secondaryChipText, { color: TIDE.title }]}>
              ESTADÍSTICAS
            </Text>
          </View>
          <View
            style={[
              styles.secondaryChip,
              {
                borderColor: withAlpha(TIDE.edge, 0.55),
                backgroundColor: withAlpha(TIDE.crestTop, 0.7),
              },
            ]}
          >
            <Text style={[styles.secondaryChipText, { color: TIDE.title }]}>
              HABILIDADES
            </Text>
          </View>
        </View>
      </View>

      <Pressable
        onPress={onBack}
        accessibilityRole="button"
        accessibilityLabel="Volver a los temas de Jugabilidad"
        testID="cards-back-bottom"
        style={({ pressed }) => [styles.bottomWrap, pressed && styles.pressed]}
      >
        <LinearGradient
          colors={['#F2D489', '#CA9A4C', '#A57437']}
          locations={[0, 0.55, 1]}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={styles.bottomButton}
        >
          <Text style={styles.bottomButtonText}>VOLVER A JUGABILIDAD</Text>
        </LinearGradient>
      </Pressable>
    </>
  );
}

const styles = StyleSheet.create({
  badge: {
    width: 58,
    height: 58,
    borderRadius: 29,
    borderWidth: 1.4,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  badgeLarge: {
    width: 68,
    height: 68,
    borderRadius: 34,
    marginBottom: 8,
  },
  badgeGlyph: {
    width: 32,
    height: 32,
  },
  badgeGlyphLarge: {
    width: 38,
    height: 38,
  },
  pressed: {
    opacity: 0.86,
    transform: [{ scale: 0.98 }],
  },
  hero: {
    alignItems: 'center',
    paddingTop: 2,
    paddingBottom: 12,
  },
  eyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  eyebrow: {
    fontFamily: fonts.label,
    fontSize: 8.6,
    letterSpacing: 2.5,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 44,
    lineHeight: 48,
    letterSpacing: 1.2,
    color: '#F8E4B4',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.85)',
    textShadowOffset: { width: 0, height: 2.5 },
    textShadowRadius: 2,
    marginTop: 2,
  },
  sub: {
    fontFamily: fonts.label,
    fontSize: 8.8,
    letterSpacing: 2,
    color: GOLD.titleSoft,
    marginTop: 2,
    textAlign: 'center',
  },
  sectionCard: {
    borderWidth: 1.1,
    borderRadius: 19,
    paddingHorizontal: 13,
    paddingTop: 12,
    paddingBottom: 13,
    marginBottom: 10,
  },
  sectionHeadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    marginBottom: 9,
  },
  sectionHeading: {
    fontFamily: fonts.label,
    fontSize: 10.2,
    letterSpacing: 1.8,
    textAlign: 'center',
    flexShrink: 1,
  },
  intro: {
    fontFamily: fonts.body,
    fontSize: 11.9,
    lineHeight: 18.2,
    letterSpacing: 0.1,
    color: '#C9BEA8',
    marginBottom: 9,
  },
  typeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 7,
  },
  typeTile: {
    width: '48.4%',
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 7,
    paddingVertical: 6,
  },
  typeTileWide: {
    width: '100%',
  },
  typeGlyphBox: {
    width: 30,
    height: 30,
    borderRadius: 9,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 4,
  },
  typeTextBlock: {
    flex: 1,
    minWidth: 0,
  },
  typeName: {
    fontFamily: fonts.label,
    fontSize: 10.2,
    lineHeight: 13.5,
    letterSpacing: 0.7,
    color: '#F4E2BB',
  },
  typeHint: {
    fontFamily: fonts.body,
    fontSize: 8.4,
    lineHeight: 11.4,
    color: '#B9AE97',
    marginTop: 1,
  },
  elements: {
    gap: 8,
  },
  elementCard: {
    borderWidth: 1,
    borderColor: withAlpha(GOLD.border, 0.5),
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingTop: 9,
    paddingBottom: 10,
    backgroundColor: 'rgba(6, 9, 7, 0.55)',
  },
  elementHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  elementIconBox: {
    width: 46,
    height: 46,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: withAlpha(GOLD.edge, 0.5),
    backgroundColor: 'rgba(20, 15, 8, 0.72)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  elementTitle: {
    flex: 1,
    fontFamily: fonts.label,
    fontSize: 11.2,
    lineHeight: 15,
    letterSpacing: 1.3,
    color: GOLD.title,
  },
  elementBody: {
    marginTop: 8,
  },
  elementText: {
    fontFamily: fonts.body,
    fontSize: 12.1,
    lineHeight: 19,
    letterSpacing: 0.12,
    color: '#DDD2BC',
  },
  term: {
    fontFamily: fonts.labelSoft,
    fontSize: 11.1,
    letterSpacing: 0.35,
    color: '#F8D7AD',
  },
  spellBadge: {
    width: 32,
    height: 32,
    borderRadius: 10,
    borderWidth: 1.6,
    borderColor: SPELL_BLUE_BRIGHT,
    backgroundColor: SPELL_BLUE,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#4F8FE8',
    shadowOpacity: 0.55,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 0 },
  },
  spellBadgeText: {
    fontFamily: fonts.number,
    fontSize: 16,
    lineHeight: 20,
    color: '#FFFFFF',
    includeFontPadding: false,
    textShadowColor: 'rgba(9, 24, 52, 0.8)',
    textShadowOffset: { width: 0, height: 1.5 },
    textShadowRadius: 1.5,
  },
  miniCards: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  miniCard: {
    borderWidth: 1,
  },
  miniCardWhite: {
    backgroundColor: '#F7F2E6',
    borderColor: '#FFFFFF',
    shadowColor: '#FFF7DF',
    shadowOpacity: 0.32,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 0 },
  },
  miniCardGray: {
    backgroundColor: '#5C6068',
    borderColor: '#8B919B',
  },
  slotsTable: {
    gap: 5,
    marginTop: 8,
  },
  slotRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: 'rgba(231, 191, 106, 0.2)',
    backgroundColor: 'rgba(255, 255, 255, 0.028)',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 5,
    minHeight: 32,
  },
  slotRowCards: {
    width: 42,
  },
  slotRowTitle: {
    width: 64,
    fontFamily: fonts.labelSoft,
    fontSize: 9.8,
    lineHeight: 13,
    letterSpacing: 0.3,
    color: '#F4E2BB',
  },
  slotRowHint: {
    flex: 1,
    minWidth: 0,
    fontFamily: fonts.body,
    fontSize: 10.2,
    lineHeight: 14,
    color: '#C9BEA8',
  },
  trapBadge: {
    width: 46,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trapNumberWrap: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  trapNumber: {
    fontFamily: fonts.number,
    fontSize: 13.5,
    lineHeight: 17,
    color: GOLD.title,
    includeFontPadding: false,
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 1.5 },
    textShadowRadius: 1.5,
  },
  rangeShape: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  rangeNumberWrap: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rangeNumber: {
    fontFamily: fonts.number,
    lineHeight: 18,
    color: GOLD.title,
    includeFontPadding: false,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 1.5 },
    textShadowRadius: 1.5,
  },
  rangeExamples: {
    flexDirection: 'row',
    gap: 7,
    marginTop: 9,
  },
  rangeExample: {
    flex: 1,
    borderWidth: 1,
    borderColor: withAlpha(GOLD.border, 0.42),
    backgroundColor: 'rgba(255, 255, 255, 0.028)',
    borderRadius: 11,
    paddingHorizontal: 6,
    paddingVertical: 8,
    alignItems: 'center',
    gap: 6,
  },
  rangeVisual: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    minHeight: 32,
  },
  rangeCaption: {
    fontFamily: fonts.body,
    fontSize: 9.4,
    lineHeight: 13.6,
    color: '#C9BEA8',
    textAlign: 'center',
  },
  rangeCaptionStrong: {
    fontFamily: fonts.labelSoft,
    fontSize: 9.4,
    letterSpacing: 0.4,
    color: GOLD.title,
  },
  outcomeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 8,
  },
  outcomeArrow: {
    fontFamily: fonts.body,
    fontSize: 13,
    color: GOLD.titleSoft,
  },
  outcomeChip: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 3,
    minHeight: 23,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outcomeChipText: {
    fontFamily: fonts.label,
    fontSize: 8.4,
    letterSpacing: 1.1,
  },
  outcomeOr: {
    fontFamily: fonts.body,
    fontSize: 9.6,
    color: '#A99C84',
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 8,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: withAlpha(GOLD.edge, 0.42),
    backgroundColor: withAlpha(GOLD.crestBottom, 0.6),
    borderRadius: 9,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  priceLabel: {
    fontFamily: fonts.label,
    fontSize: 8.8,
    letterSpacing: 1.2,
    color: GOLD.title,
  },
  secondaryRow: {
    flexDirection: 'row',
    gap: 7,
  },
  secondaryTile: {
    flex: 1,
    minWidth: 0,
    minHeight: 68,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 4,
    paddingVertical: 8,
  },
  secondaryGlyphBox: {
    width: 28,
    height: 28,
  },
  secondaryName: {
    fontFamily: fonts.label,
    fontSize: 8.8,
    lineHeight: 12,
    letterSpacing: 0.6,
    color: TIDE.title,
    textAlign: 'center',
  },
  secondaryChips: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 7,
    marginTop: 9,
  },
  secondaryChip: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 4,
  },
  secondaryChipText: {
    fontFamily: fonts.label,
    fontSize: 8.8,
    letterSpacing: 1.1,
  },
  bottomWrap: {
    marginTop: 5,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#F7E3AE',
    overflow: 'hidden',
  },
  bottomButton: {
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomButtonText: {
    fontFamily: fonts.label,
    fontSize: 11,
    letterSpacing: 1.8,
    color: '#2A1A08',
  },
});
