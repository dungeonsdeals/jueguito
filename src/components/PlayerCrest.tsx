import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, {
  Circle,
  Defs,
  LinearGradient as SvgLinearGradient,
  Path,
  RadialGradient,
  Stop,
} from 'react-native-svg';

import { fonts } from '../theme';
import type { CounterAccent, PlayerNumber } from '../types';

const SHIELD_PATH =
  'M50 2 C62 7 74 9 89 10 L91 53 C91 75 73 92 50 104 C27 92 9 75 9 53 L11 10 C26 9 38 7 50 2 Z';
const INNER_SHIELD_PATH =
  'M50 10 C60 14 70 16 84 17 L86 53 C86 71 71 86 50 96 C29 86 14 71 14 53 L16 17 C30 16 40 14 50 10 Z';

interface PlayerCrestProps {
  player: PlayerNumber;
  accent: CounterAccent;
  /** Ancho del escudo en px; la altura mantiene la proporción 100:108. */
  size: number;
  idPrefix: string;
  /** testID del número grande del escudo. */
  numberTestID?: string;
}

/** Escudo con el número del jugador en el color de su paleta. */
export function PlayerCrest({
  player,
  accent,
  size,
  idPrefix,
  numberTestID,
}: PlayerCrestProps) {
  const height = Math.round(size * 1.08);
  const id = `${idPrefix}-p${player}`;
  const numberSize = Math.round(size * 0.46);

  return (
    <View
      style={{ width: size, height }}
      pointerEvents="none"
      accessible={false}
      importantForAccessibility="no-hide-descendants"
    >
      <Svg width={size} height={height} viewBox="0 0 100 108">
        <Defs>
          <SvgLinearGradient id={`${id}-rim`} x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#FBE9B8" />
            <Stop offset="0.28" stopColor="#D8AD60" />
            <Stop offset="0.6" stopColor="#9B6D36" />
            <Stop offset="0.83" stopColor="#E4BD73" />
            <Stop offset="1" stopColor="#775022" />
          </SvgLinearGradient>
          <SvgLinearGradient id={`${id}-field`} x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={accent.crestTop} />
            <Stop offset="1" stopColor={accent.crestBottom} />
          </SvgLinearGradient>
          <RadialGradient id={`${id}-shine`} cx="50%" cy="36%" r="60%">
            <Stop offset="0" stopColor={accent.glow} stopOpacity="0.55" />
            <Stop offset="1" stopColor={accent.glow} stopOpacity="0" />
          </RadialGradient>
        </Defs>

        <Path
          d={SHIELD_PATH}
          transform="translate(0, 2.8)"
          fill="#000000"
          fillOpacity="0.55"
        />
        <Path
          d={SHIELD_PATH}
          fill={`url(#${id}-rim)`}
          stroke="#2C1B0C"
          strokeWidth="1.7"
        />
        <Path
          d={INNER_SHIELD_PATH}
          fill={`url(#${id}-field)`}
          stroke="#3F2A12"
          strokeWidth="1.3"
        />
        <Path d={INNER_SHIELD_PATH} fill={`url(#${id}-shine)`} />

        {/* Gema superior y remaches laterales */}
        <Path
          d="M50 15.5 L54.6 21 L50 26.5 L45.4 21 Z"
          fill={accent.title}
          stroke="#3A240E"
          strokeWidth="1"
        />
        <Path
          d="M50 18 L52.2 21 L50 24 L47.8 21 Z"
          fill={accent.crestBottom}
          fillOpacity="0.35"
        />
        <Circle cx="22" cy="37" r="1.35" fill="#EBCB88" fillOpacity="0.75" />
        <Circle cx="78" cy="37" r="1.35" fill="#EBCB88" fillOpacity="0.75" />
      </Svg>

      <View style={[styles.numberWrap, { paddingTop: Math.round(height * 0.09) }]}>
        <Text
          style={[
            styles.number,
            {
              color: accent.title,
              fontSize: numberSize,
              lineHeight: numberSize + 8,
            },
          ]}
          testID={numberTestID}
          maxFontSizeMultiplier={1.15}
        >
          {player}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  numberWrap: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  number: {
    fontFamily: fonts.label,
    textAlign: 'center',
    includeFontPadding: false,
    textShadowColor: 'rgba(0, 0, 0, 0.85)',
    textShadowOffset: { width: 0, height: 2.5 },
    textShadowRadius: 3,
  },
});
