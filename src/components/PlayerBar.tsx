import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { getPlayerConfig } from '../players';
import { fonts, withAlpha } from '../theme';
import type { CardSize, PlayerNumber } from '../types';
import { PlayerCrest } from './PlayerCrest';

interface SizeConfig {
  crest: number;
  radius: number;
  padH: number;
  padV: number;
  gap: number;
  label: number;
  sub: number;
  swapFont: number;
  swapPadH: number;
  swapPadV: number;
  swapIcon: number;
}

const SIZES: Record<CardSize, SizeConfig> = {
  regular: {
    crest: 27,
    radius: 18,
    padH: 10,
    padV: 4,
    gap: 8,
    label: 12.2,
    sub: 7,
    swapFont: 7.4,
    swapPadH: 8,
    swapPadV: 4,
    swapIcon: 12,
  },
  compact: {
    crest: 24,
    radius: 16,
    padH: 9,
    padV: 3,
    gap: 7,
    label: 11.2,
    sub: 6.5,
    swapFont: 6.8,
    swapPadH: 7,
    swapPadV: 3,
    swapIcon: 11,
  },
  tiny: {
    crest: 21,
    radius: 14,
    padH: 8,
    padV: 2,
    gap: 6,
    label: 10.2,
    sub: 6,
    swapFont: 6.2,
    swapPadH: 6,
    swapPadV: 2,
    swapIcon: 10,
  },
};

function SwapIcon({ size, color }: { size: number; color: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 16 15">
      <Path
        d="M2.4 5.2 H12.6 M9.8 2.4 L12.6 5.2 L9.8 8 M13.6 10.2 H3.4 M6.2 7.4 L3.4 10.2 L6.2 13"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function Diamond({ size = 5, color }: { size?: number; color: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 12 12">
      <Path d="M6 0.8 L11.2 6 L6 11.2 L0.8 6 Z" fill={color} />
    </Svg>
  );
}

interface PlayerBarProps {
  player: PlayerNumber;
  onChangePlayer: () => void;
  size?: CardSize;
}

/**
 * Barra del jugador activo en la pantalla de contadores: muestra «Jugador N»
 * con el color de su paleta y permite volver a la selección de jugador.
 */
export function PlayerBar({
  player,
  onChangePlayer,
  size = 'regular',
}: PlayerBarProps) {
  const config = getPlayerConfig(player);
  const { accent } = config;
  const cfg = SIZES[size];

  return (
    <Pressable
      onPress={onChangePlayer}
      accessibilityRole="button"
      accessibilityLabel={`Jugador ${player}, color ${config.colorName}. Cambiar de jugador`}
      testID="player-badge"
      hitSlop={6}
      style={({ pressed }) => [
        styles.shadow,
        { shadowColor: accent.glow, borderRadius: cfg.radius },
        pressed && styles.pressed,
      ]}
    >
      <LinearGradient
        colors={[accent.bannerTop, accent.bannerBottom]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={[
          styles.bar,
          {
            borderColor: accent.border,
            borderRadius: cfg.radius,
            paddingHorizontal: cfg.padH,
            paddingVertical: cfg.padV,
            gap: cfg.gap,
          },
        ]}
      >
        <PlayerCrest
          player={player}
          accent={accent}
          size={cfg.crest}
          idPrefix="player-bar-crest"
        />

        <View style={styles.textBlock}>
          <Text
            style={[
              styles.label,
              {
                color: accent.title,
                fontSize: cfg.label,
                lineHeight: cfg.label + 3,
              },
            ]}
            testID="current-player-label"
            numberOfLines={1}
            maxFontSizeMultiplier={1.15}
          >
            JUGADOR {player}
          </Text>
          <View style={styles.colorRow}>
            <Diamond size={4.5} color={accent.titleSoft} />
            <Text
              style={[
                styles.sub,
                {
                  color: accent.titleSoft,
                  fontSize: cfg.sub,
                  lineHeight: cfg.sub + 2,
                },
              ]}
              testID="current-player-color"
              numberOfLines={1}
              maxFontSizeMultiplier={1.15}
            >
              {config.colorName.toUpperCase()}
            </Text>
          </View>
        </View>

        <View
          style={[
            styles.swap,
            {
              borderColor: withAlpha(accent.edgeBright, 0.5),
              backgroundColor: withAlpha(accent.crestBottom, 0.55),
              borderRadius: cfg.radius - 5,
              paddingHorizontal: cfg.swapPadH,
              paddingVertical: cfg.swapPadV,
            },
          ]}
        >
          <SwapIcon size={cfg.swapIcon} color={accent.title} />
          <Text
            style={[
              styles.swapText,
              { color: accent.title, fontSize: cfg.swapFont },
            ]}
            numberOfLines={1}
            maxFontSizeMultiplier={1.1}
          >
            CAMBIAR
          </Text>
        </View>
      </LinearGradient>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  shadow: {
    alignSelf: 'center',
    shadowOpacity: 0.32,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  pressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.2,
    overflow: 'hidden',
  },
  textBlock: {
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  label: {
    fontFamily: fonts.label,
    letterSpacing: 1.1,
    textShadowColor: 'rgba(0, 0, 0, 0.65)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
  colorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  sub: {
    fontFamily: fonts.labelSoft,
    letterSpacing: 1.2,
  },
  swap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
  },
  swapText: {
    fontFamily: fonts.label,
    letterSpacing: 0.9,
  },
});
