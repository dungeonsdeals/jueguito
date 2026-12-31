import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

import { PLAYERS, getPlayerConfig } from '../players';
import { colors, fonts, withAlpha } from '../theme';
import type { PlayerNumber } from '../types';
import { CounterArrowButton } from './CounterCard';
import { MedievalBackdrop } from './MedievalBackdrop';
import { PlayerCrest } from './PlayerCrest';
import { Torch } from './Torch';

interface PlayerSelectScreenProps {
  player: PlayerNumber;
  onChangePlayer: (next: PlayerNumber) => void;
  onConfirm: () => void;
}

function Diamond({ size = 6, color }: { size?: number; color: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 12 12">
      <Path d="M6 0.8 L11.2 6 L6 11.2 L0.8 6 Z" fill={color} />
    </Svg>
  );
}

function EnterArrow({ color }: { color: string }) {
  return (
    <Svg width={16} height={13} viewBox="0 0 18 14">
      <Path
        d="M2 7 H15.6 M11 2.4 L15.6 7 L11 11.6"
        fill="none"
        stroke={color}
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Pantalla previa a los contadores: se elige Jugador 1–5 y cambia el color. */
export function PlayerSelectScreen({
  player,
  onChangePlayer,
  onConfirm,
}: PlayerSelectScreenProps) {
  const { width, height } = useWindowDimensions();
  const compact = height < 720 || width < 360;
  const config = getPlayerConfig(player);
  const { accent } = config;
  const crestSize = compact ? 112 : 138;
  const pulse = useRef(new Animated.Value(1)).current;
  const previousPlayer = useRef(player);

  useEffect(() => {
    if (previousPlayer.current === player) return;
    previousPlayer.current = player;
    pulse.setValue(0.9);
    Animated.spring(pulse, {
      toValue: 1,
      speed: 18,
      bounciness: 11,
      useNativeDriver: Platform.OS !== 'web',
    }).start();
  }, [player, pulse]);

  const crestHeight = Math.round(crestSize * 1.08);
  const stageHeight = crestHeight + 10;
  const halo = Math.round(crestSize * 1.46);

  return (
    <View style={styles.root} testID="player-select-screen">
      <MedievalBackdrop glowColor={accent.glow} />
      <LinearGradient
        colors={[
          withAlpha(accent.glow, 0.2),
          withAlpha(accent.glow, 0.04),
          'rgba(0, 0, 0, 0)',
        ]}
        locations={[0, 0.42, 1]}
        style={StyleSheet.absoluteFill}
        pointerEvents="none"
      />

      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          bounces={false}
          overScrollMode="never"
        >
          <View
            style={[
              styles.page,
              compact && styles.pageCompact,
            ]}
          >
            <View style={styles.header}>
              <View style={styles.titleRow}>
                <Torch
                  idPrefix="player-select-torch-left"
                  size={compact ? 'tiny' : 'compact'}
                />
                <View
                  style={styles.titleBlock}
                  accessibilityRole="header"
                  accessibilityLabel="Dungeon Deals"
                >
                  <Text
                    style={[
                      styles.logoTop,
                      compact && styles.logoTopCompact,
                    ]}
                    maxFontSizeMultiplier={1.15}
                    numberOfLines={1}
                  >
                    DUNGEON
                  </Text>
                  <Text
                    style={[
                      styles.logoBottom,
                      compact && styles.logoBottomCompact,
                    ]}
                    maxFontSizeMultiplier={1.15}
                    numberOfLines={1}
                  >
                    DEALS
                  </Text>
                </View>
                <Torch
                  idPrefix="player-select-torch-right"
                  size={compact ? 'tiny' : 'compact'}
                />
              </View>

              <View style={styles.subtitleRow}>
                <View
                  style={[
                    styles.subtitleRule,
                    { backgroundColor: withAlpha(accent.edge, 0.55) },
                  ]}
                />
                <Diamond size={5} color={accent.titleSoft} />
                <Text
                  style={[
                    styles.subtitle,
                    compact && styles.subtitleCompact,
                  ]}
                  numberOfLines={1}
                  maxFontSizeMultiplier={1.2}
                >
                  ELIGE A TU JUGADOR
                </Text>
                <Diamond size={5} color={accent.titleSoft} />
                <View
                  style={[
                    styles.subtitleRule,
                    { backgroundColor: withAlpha(accent.edge, 0.55) },
                  ]}
                />
              </View>
            </View>

            <Animated.View
              style={[
                styles.stageShadow,
                {
                  shadowColor: accent.glow,
                  transform: [{ scale: pulse }],
                },
              ]}
            >
              <View
                style={[
                  styles.stage,
                  compact && styles.stageCompact,
                  { borderColor: accent.border },
                ]}
                testID="player-stage"
              >
                <LinearGradient
                  colors={['#1C251E', '#111813', '#0A0E0B']}
                  locations={[0, 0.55, 1]}
                  style={StyleSheet.absoluteFill}
                />
                <LinearGradient
                  colors={[
                    withAlpha(accent.glow, 0.28),
                    withAlpha(accent.bannerTop, 0.5),
                    'rgba(0, 0, 0, 0)',
                  ]}
                  locations={[0, 0.48, 1]}
                  style={StyleSheet.absoluteFill}
                />
                <View
                  pointerEvents="none"
                  style={[
                    styles.cornerTopLeft,
                    { borderColor: withAlpha(accent.edgeBright, 0.55) },
                  ]}
                />
                <View
                  pointerEvents="none"
                  style={[
                    styles.cornerBottomRight,
                    { borderColor: withAlpha(accent.edgeBright, 0.55) },
                  ]}
                />

                <View style={styles.stageKickerRow}>
                  <View
                    style={[
                      styles.kickerLine,
                      { backgroundColor: withAlpha(accent.edge, 0.6) },
                    ]}
                  />
                  <Diamond size={5} color={accent.titleSoft} />
                  <Text
                    style={[
                      styles.stageKicker,
                      { color: accent.titleSoft },
                    ]}
                  >
                    TU JUGADOR
                  </Text>
                  <Diamond size={5} color={accent.titleSoft} />
                  <View
                    style={[
                      styles.kickerLine,
                      { backgroundColor: withAlpha(accent.edge, 0.6) },
                    ]}
                  />
                </View>

                <View style={[styles.crestArea, { height: stageHeight }]}>
                  <View
                    pointerEvents="none"
                    style={[
                      styles.halo,
                      {
                        width: halo,
                        height: halo,
                        borderRadius: halo / 2,
                        marginLeft: -halo / 2,
                        top: (stageHeight - halo) / 2,
                        backgroundColor: withAlpha(accent.glow, 0.12),
                        borderColor: withAlpha(accent.glow, 0.24),
                      },
                    ]}
                  />
                  <View
                    pointerEvents="none"
                    style={[
                      styles.haloInner,
                      {
                        width: crestSize * 1.2,
                        height: crestSize * 1.2,
                        borderRadius: crestSize,
                        marginLeft: -crestSize * 0.6,
                        top: (stageHeight - crestSize * 1.2) / 2,
                        backgroundColor: withAlpha(accent.glow, 0.12),
                      },
                    ]}
                  />
                  <PlayerCrest
                    player={player}
                    accent={accent}
                    size={crestSize}
                    idPrefix="player-select-crest"
                    numberTestID="player-select-value"
                  />
                </View>

                <Text
                  style={[
                    styles.stageName,
                    compact && styles.stageNameCompact,
                    { color: accent.title },
                  ]}
                  testID="player-select-name"
                  maxFontSizeMultiplier={1.15}
                  numberOfLines={1}
                >
                  JUGADOR {player}
                </Text>

                <View
                  style={[
                    styles.colorChip,
                    {
                      backgroundColor: withAlpha(accent.crestBottom, 0.72),
                      borderColor: withAlpha(accent.edge, 0.75),
                    },
                  ]}
                >
                  <View
                    style={[
                      styles.colorSwatch,
                      {
                        backgroundColor: accent.pip,
                        borderColor: accent.pipBright,
                      },
                    ]}
                  />
                  <Text
                    style={[
                      styles.colorChipText,
                      { color: accent.title },
                    ]}
                    testID="player-color-name"
                    maxFontSizeMultiplier={1.15}
                  >
                    COLOR {config.colorName.toUpperCase()}
                  </Text>
                </View>
              </View>
            </Animated.View>

            <View style={styles.selectorRow}>
              <CounterArrowButton
                direction="left"
                accent={accent}
                idPrefix="player-select-left"
                disabled={player <= 1}
                onPress={() => onChangePlayer((player - 1) as PlayerNumber)}
                accessibilityLabel="Jugador anterior"
                testID="player-dec"
                size={compact ? 36 : 42}
              />

              <View style={styles.options}>
                {PLAYERS.map((option) => {
                  const selected = option.number === player;
                  const optionAccent = option.accent;
                  const optionSize = compact ? 30 : 34;
                  return (
                    <Pressable
                      key={option.number}
                      onPress={() => onChangePlayer(option.number)}
                      accessibilityRole="button"
                      accessibilityLabel={`Jugador ${option.number}, color ${option.colorName}`}
                      accessibilityState={{ selected }}
                      aria-selected={selected}
                      testID={`player-option-${option.number}`}
                      hitSlop={4}
                      style={({ pressed }) => [
                        styles.optionPressable,
                        pressed && styles.optionPressed,
                      ]}
                    >
                      <View
                        style={[
                          styles.optionDot,
                          {
                            width: optionSize,
                            height: optionSize,
                            borderRadius: optionSize / 2,
                            backgroundColor: selected
                              ? optionAccent.bannerTop
                              : '#111813',
                            borderColor: selected
                              ? optionAccent.title
                              : withAlpha(optionAccent.edge, 0.68),
                            borderWidth: selected ? 2 : 1.2,
                          },
                          selected && {
                            shadowColor: optionAccent.glow,
                            shadowOpacity: 0.85,
                            shadowRadius: 8,
                            shadowOffset: { width: 0, height: 0 },
                            elevation: 6,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.optionText,
                            {
                              color: selected
                                ? optionAccent.title
                                : optionAccent.titleSoft,
                              fontSize: compact ? 12.5 : 14,
                            },
                          ]}
                          maxFontSizeMultiplier={1.1}
                        >
                          {option.number}
                        </Text>
                      </View>
                    </Pressable>
                  );
                })}
              </View>

              <CounterArrowButton
                direction="right"
                accent={accent}
                idPrefix="player-select-right"
                disabled={player >= 5}
                onPress={() => onChangePlayer((player + 1) as PlayerNumber)}
                accessibilityLabel="Jugador siguiente"
                testID="player-inc"
                size={compact ? 36 : 42}
              />
            </View>

            <Pressable
              onPress={onConfirm}
              accessibilityRole="button"
              accessibilityLabel={`Entrar a la mazmorra como Jugador ${player}`}
              testID="player-confirm"
              style={({ pressed }) => [
                styles.ctaShadow,
                { shadowColor: accent.glow },
                pressed && styles.ctaPressed,
              ]}
            >
              <LinearGradient
                colors={[accent.title, accent.pip, accent.edge]}
                locations={[0, 0.46, 1]}
                start={{ x: 0, y: 0.5 }}
                end={{ x: 1, y: 0.5 }}
                style={[
                  styles.cta,
                  compact && styles.ctaCompact,
                  { borderColor: accent.edgeBright },
                ]}
              >
                <Text
                  style={[
                    styles.ctaText,
                    compact && styles.ctaTextCompact,
                  ]}
                  maxFontSizeMultiplier={1.15}
                  numberOfLines={1}
                >
                  ENTRAR A LA MAZMORRA
                </Text>
                <View style={styles.ctaArrow}>
                  <EnterArrow color="#1E160D" />
                </View>
              </LinearGradient>
            </Pressable>

            <Text style={styles.note}>
              Podrás cambiar de jugador desde la sala principal.
            </Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  safe: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  page: {
    width: '100%',
    maxWidth: 460,
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 8,
  },
  pageCompact: {
    paddingHorizontal: 16,
    paddingTop: 4,
    paddingBottom: 5,
  },
  header: {
    alignItems: 'center',
    marginBottom: 12,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  titleBlock: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  logoTop: {
    fontFamily: fonts.display,
    fontSize: 39,
    lineHeight: 40,
    letterSpacing: 1.1,
    color: '#F3E6C9',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.9)',
    textShadowOffset: { width: 0, height: 2.5 },
    textShadowRadius: 2,
    marginBottom: -5,
  },
  logoTopCompact: {
    fontSize: 32,
    lineHeight: 33,
    letterSpacing: 0.9,
    marginBottom: -4,
  },
  logoBottom: {
    fontFamily: fonts.display,
    fontSize: 47,
    lineHeight: 46,
    letterSpacing: 2,
    color: '#EDBF66',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.9)',
    textShadowOffset: { width: 0, height: 2.5 },
    textShadowRadius: 2,
    paddingHorizontal: 3,
  },
  logoBottomCompact: {
    fontSize: 39,
    lineHeight: 38,
    letterSpacing: 1.6,
  },
  subtitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 5,
    alignSelf: 'stretch',
  },
  subtitleRule: {
    flex: 1,
    height: 1,
    maxWidth: 44,
  },
  subtitle: {
    fontFamily: fonts.labelSoft,
    fontSize: 9.2,
    letterSpacing: 2.1,
    color: '#C9B68C',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.7)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
  subtitleCompact: {
    fontSize: 8.4,
    letterSpacing: 1.7,
  },
  stageShadow: {
    borderRadius: 24,
    shadowOpacity: 0.36,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 10 },
    elevation: 10,
  },
  stage: {
    borderRadius: 24,
    borderWidth: 1.4,
    overflow: 'hidden',
    alignItems: 'center',
    paddingTop: 13,
    paddingBottom: 15,
    paddingHorizontal: 16,
  },
  stageCompact: {
    borderRadius: 20,
    paddingTop: 9,
    paddingBottom: 10,
    paddingHorizontal: 12,
  },
  cornerTopLeft: {
    position: 'absolute',
    top: 8,
    left: 8,
    width: 17,
    height: 17,
    borderTopWidth: 1.4,
    borderLeftWidth: 1.4,
    borderTopLeftRadius: 6,
  },
  cornerBottomRight: {
    position: 'absolute',
    right: 8,
    bottom: 8,
    width: 17,
    height: 17,
    borderBottomWidth: 1.4,
    borderRightWidth: 1.4,
    borderBottomRightRadius: 6,
  },
  stageKickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    alignSelf: 'stretch',
  },
  kickerLine: {
    flex: 1,
    height: 1,
    maxWidth: 48,
  },
  stageKicker: {
    fontFamily: fonts.label,
    fontSize: 8.6,
    letterSpacing: 2.3,
  },
  crestArea: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  halo: {
    position: 'absolute',
    left: '50%',
    borderWidth: 1,
  },
  haloInner: {
    position: 'absolute',
    left: '50%',
  },
  stageName: {
    fontFamily: fonts.display,
    fontSize: 31,
    lineHeight: 36,
    letterSpacing: 2.6,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 2,
  },
  stageNameCompact: {
    fontSize: 26,
    lineHeight: 30,
    letterSpacing: 2.2,
  },
  colorChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 11,
    paddingVertical: 3.5,
    marginTop: 5,
  },
  colorSwatch: {
    width: 8,
    height: 8,
    borderRadius: 4,
    borderWidth: 1,
  },
  colorChipText: {
    fontFamily: fonts.labelSoft,
    fontSize: 8.2,
    letterSpacing: 1.7,
  },
  selectorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 11,
    paddingHorizontal: 2,
  },
  options: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingHorizontal: 4,
  },
  optionPressable: {
    borderRadius: 999,
  },
  optionPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.93 }],
  },
  optionDot: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionText: {
    fontFamily: fonts.label,
    textAlign: 'center',
    includeFontPadding: false,
  },
  ctaShadow: {
    marginTop: 12,
    borderRadius: 18,
    shadowOpacity: 0.42,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 7 },
    elevation: 10,
  },
  ctaPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  cta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    borderRadius: 18,
    borderWidth: 1.3,
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  ctaCompact: {
    borderRadius: 16,
    paddingVertical: 11,
    paddingHorizontal: 14,
  },
  ctaText: {
    fontFamily: fonts.label,
    fontSize: 13.2,
    letterSpacing: 1.8,
    color: '#1E160D',
    textShadowColor: 'rgba(255, 255, 255, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 0.5,
  },
  ctaTextCompact: {
    fontSize: 11.8,
    letterSpacing: 1.4,
  },
  ctaArrow: {
    marginTop: 1,
  },
  note: {
    fontFamily: fonts.body,
    fontSize: 8.4,
    lineHeight: 12,
    letterSpacing: 1.1,
    color: '#A99C84',
    textAlign: 'center',
    marginTop: 9,
  },
});
