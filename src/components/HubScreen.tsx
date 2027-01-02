import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, G, Path, Rect } from 'react-native-svg';

import { ACCENTS } from '../accents';
import { getPlayerConfig } from '../players';
import { TAROT_CARD_COUNT, TAROT_CATEGORIES } from '../tarot';
import { colors, fonts, withAlpha } from '../theme';
import type { CardSize, CounterAccent, PlayerNumber } from '../types';
import { MedievalBackdrop } from './MedievalBackdrop';
import { PlayerBar } from './PlayerBar';
import { Torch } from './Torch';

interface HubScreenProps {
  player: PlayerNumber;
  size: CardSize;
  onOpenCounters: () => void;
  onOpenTarot: () => void;
  onOpenGameplay: () => void;
  onOpenDice: () => void;
  onChangePlayer: () => void;
}

function Diamond({ size = 6, color }: { size?: number; color: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 12 12">
      <Path d="M6 0.8 L11.2 6 L6 11.2 L0.8 6 Z" fill={color} />
    </Svg>
  );
}

function ChevronRight({ color, size = 9 }: { color: string; size?: number }) {
  return (
    <Svg width={size} height={size * 1.55} viewBox="0 0 8 14">
      <Path
        d="M1.6 1.6 L6.4 7 L1.6 12.4"
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Contadores: ábaco con cuentas doradas. */
function CountersGlyph({ color, accent }: { color: string; accent: CounterAccent }) {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 32 32">
      <Path
        d="M5 6.5 H27 M5 16 H27 M5 25.5 H27"
        fill="none"
        stroke={color}
        strokeOpacity="0.55"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <Circle cx="10.4" cy="6.5" r="3.2" fill={color} stroke="#2A1A08" strokeWidth="1" />
      <Circle cx="20.6" cy="6.5" r="3.2" fill={accent.edgeBright} stroke="#2A1A08" strokeWidth="1" />
      <Circle cx="16" cy="16" r="3.2" fill={color} stroke="#2A1A08" strokeWidth="1" />
      <Circle cx="23.4" cy="16" r="2.4" fill={accent.edgeBright} stroke="#2A1A08" strokeWidth="0.9" />
      <Circle cx="8.2" cy="16" r="2.4" fill={accent.edgeBright} stroke="#2A1A08" strokeWidth="0.9" />
      <Circle cx="13.2" cy="25.5" r="3.2" fill={color} stroke="#2A1A08" strokeWidth="1" />
      <Circle cx="6" cy="25.5" r="2.4" fill={accent.edgeBright} stroke="#2A1A08" strokeWidth="0.9" />
      <Path
        d="M5 3.6 V28.4 M27 3.6 V28.4"
        fill="none"
        stroke={accent.edgeBright}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** DLC taroc: carta con estrella de ocho puntas. */
function TarotGlyph({ color, accent }: { color: string; accent: CounterAccent }) {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 32 32">
      <Path
        d="M9 3.6 H23 L25.4 6 V26 L23 28.4 H9 L6.6 26 V6 Z"
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <Path
        d="M16 8.4 L17.7 13.9 L22.6 15.8 L17.7 17.7 L16 23.2 L14.3 17.7 L9.4 15.8 L14.3 13.9 Z"
        fill={color}
        stroke="#2A1A08"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
      <Circle cx="16" cy="15.8" r="1.7" fill={accent.edgeBright} />
      <Path
        d="M11.6 5.8 H20.4 M11.6 26.2 H20.4"
        fill="none"
        stroke={accent.edgeBright}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Jugabilidad: libro abierto con espada. */
function GameplayGlyph({ color, accent }: { color: string; accent: CounterAccent }) {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 32 32">
      <Path
        d="M16 7.4 C12.8 5.4 8.6 5.4 4.8 6.8 V25.2 C8.6 23.8 12.8 23.8 16 25.8 C19.2 23.8 23.4 23.8 27.2 25.2 V6.8 C23.4 5.4 19.2 5.4 16 7.4 Z"
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <Path
        d="M16 7.6 V25.6"
        fill="none"
        stroke={accent.edgeBright}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <Path
        d="M8 10.6 C9.8 10.4 11.4 10.6 12.8 11.3 M8 14.4 C9.8 14.2 11.4 14.4 12.8 15.1 M8 18.2 C9.8 18 11.4 18.2 12.8 18.9"
        fill="none"
        stroke={color}
        strokeOpacity="0.7"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <Path
        d="M19.4 10.2 L23.6 14.4 M22.8 7.6 L24.8 9.6 M19 13.8 L21 15.8"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </Svg>
  );
}

/** Dados: par de dados con puntos. */
function DadosGlyph({ color, accent }: { color: string; accent: CounterAccent }) {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 32 32">
      <G transform="rotate(-14 11 11)">
        <Rect
          x="4"
          y="4"
          width="13.5"
          height="13.5"
          rx="3.1"
          fill={withAlpha(accent.edgeBright, 0.12)}
          stroke={accent.edgeBright}
          strokeWidth="1.7"
        />
        <Circle cx="7.9" cy="7.9" r="1.15" fill={accent.edgeBright} />
        <Circle cx="13.6" cy="13.6" r="1.15" fill={accent.edgeBright} />
        <Circle cx="13.6" cy="7.9" r="1.15" fill={accent.edgeBright} />
      </G>
      <G transform="rotate(11 21 20)">
        <Rect
          x="13"
          y="12"
          width="16"
          height="16"
          rx="3.5"
          fill={withAlpha(color, 0.17)}
          stroke={color}
          strokeWidth="1.9"
        />
        <Circle cx="17" cy="16" r="1.45" fill={color} />
        <Circle cx="25" cy="24" r="1.45" fill={color} />
        <Circle cx="21" cy="20" r="1.45" fill={color} />
        <Circle cx="25" cy="16" r="1.45" fill={accent.edgeBright} />
        <Circle cx="17" cy="24" r="1.45" fill={accent.edgeBright} />
      </G>
    </Svg>
  );
}

interface HubEntry {
  key: 'counters' | 'tarot' | 'gameplay' | 'dice';
  title: string;
  kicker: string;
  description: string;
  accent: CounterAccent;
  testID: string;
  accessibilityLabel: string;
  onPress: () => void;
  glyph: (props: { color: string; accent: CounterAccent }) => React.ReactNode;
}

/** Sala principal tras elegir jugador: Contadores, DLC taroc, Jugabilidad y Dados. */
export function HubScreen({
  player,
  size,
  onOpenCounters,
  onOpenTarot,
  onOpenGameplay,
  onOpenDice,
  onChangePlayer,
}: HubScreenProps) {
  const { width, height } = useWindowDimensions();
  const compact = height < 700 || width < 360;
  const tiny = size === 'tiny';
  const playerAccent = getPlayerConfig(player).accent;

  const entries: HubEntry[] = [
    {
      key: 'counters',
      title: 'Contadores',
      kicker: 'LLEVA LA CUENTA',
      description: 'Vueltas, misiones, propiedades y puntos de victoria.',
      accent: ACCENTS.gold,
      testID: 'hub-counters',
      accessibilityLabel: 'Abrir Contadores',
      onPress: onOpenCounters,
      glyph: CountersGlyph,
    },
    {
      key: 'tarot',
      title: 'DLC taroc',
      kicker: `${TAROT_CATEGORIES.length} PALOS · ${TAROT_CARD_COUNT} CARTAS`,
      description: 'Arcanos Mayores, Copas, Bastos, Oros y Espadas.',
      accent: ACCENTS.violet,
      testID: 'hub-tarot',
      accessibilityLabel: 'Abrir DLC taroc',
      onPress: onOpenTarot,
      glyph: TarotGlyph,
    },
    {
      key: 'gameplay',
      title: 'Jugabilidad',
      kicker: 'REGLAS DE LA MAZMORRA',
      description: 'Consulta cómo se juega y cómo funciona el combate.',
      accent: ACCENTS.ember,
      testID: 'hub-gameplay',
      accessibilityLabel: 'Abrir Jugabilidad',
      onPress: onOpenGameplay,
      glyph: GameplayGlyph,
    },
    {
      key: 'dice',
      title: 'Dados',
      kicker: 'D4 · D6 · D10 · D12 · D20',
      description: 'Lanza dados de 4, 6, 10, 12 y 20 caras.',
      accent: ACCENTS.tide,
      testID: 'hub-dice',
      accessibilityLabel: 'Abrir Dados',
      onPress: onOpenDice,
      glyph: DadosGlyph,
    },
  ];

  return (
    <View style={styles.root} testID="hub-screen">
      <MedievalBackdrop glowColor={playerAccent.glow} />
      <LinearGradient
        colors={[
          withAlpha(playerAccent.glow, 0.16),
          withAlpha(playerAccent.glow, 0.03),
          'rgba(0, 0, 0, 0)',
        ]}
        locations={[0, 0.4, 1]}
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
                  idPrefix="hub-torch-left"
                  size={tiny ? 'tiny' : 'compact'}
                />
                <View
                  style={styles.titleBlock}
                  accessibilityRole="header"
                  accessibilityLabel="Dungeon Deals"
                >
                  <Text
                    style={[styles.logoTop, compact && styles.logoTopCompact]}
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
                  idPrefix="hub-torch-right"
                  size={tiny ? 'tiny' : 'compact'}
                />
              </View>

              <View style={styles.subtitleRow}>
                <View
                  style={[
                    styles.subtitleRule,
                    { backgroundColor: withAlpha(playerAccent.edge, 0.55) },
                  ]}
                />
                <Diamond size={5} color={playerAccent.titleSoft} />
                <Text
                  style={[styles.subtitle, compact && styles.subtitleCompact]}
                  numberOfLines={1}
                  maxFontSizeMultiplier={1.2}
                >
                  SALA PRINCIPAL
                </Text>
                <Diamond size={5} color={playerAccent.titleSoft} />
                <View
                  style={[
                    styles.subtitleRule,
                    { backgroundColor: withAlpha(playerAccent.edge, 0.55) },
                  ]}
                />
              </View>
            </View>

            <View style={[styles.playerSlot, compact && styles.playerSlotCompact]}>
              <PlayerBar
                player={player}
                onChangePlayer={onChangePlayer}
                size={size}
              />
            </View>

            <View
              style={[
                styles.entriesHeader,
                compact && styles.entriesHeaderCompact,
              ]}
            >
              <View style={styles.entriesRule} />
              <Text style={styles.entriesKicker}>ELIGE TU DESTINO</Text>
              <View style={styles.entriesRule} />
            </View>

            <View style={[styles.entries, compact && styles.entriesCompact]}>
              {entries.map((entry) => {
                const entryAccent = entry.accent;
                return (
                  <Pressable
                    key={entry.key}
                    onPress={entry.onPress}
                    accessibilityRole="button"
                    accessibilityLabel={entry.accessibilityLabel}
                    testID={entry.testID}
                    style={({ pressed }) => [
                      styles.entryShadow,
                      {
                        shadowColor: entryAccent.glow,
                        borderRadius: compact ? 18 : 21,
                      },
                      pressed && styles.entryPressed,
                    ]}
                  >
                    <LinearGradient
                      colors={[
                        entryAccent.bannerTop,
                        '#151B15',
                        '#0C100D',
                      ]}
                      locations={[0, 0.52, 1]}
                      style={[
                        styles.entry,
                        compact && styles.entryCompact,
                        { borderColor: entryAccent.border },
                      ]}
                    >
                      <LinearGradient
                        colors={[
                          withAlpha(entryAccent.glow, 0.26),
                          'rgba(0, 0, 0, 0)',
                        ]}
                        start={{ x: 0, y: 0.5 }}
                        end={{ x: 1, y: 0.5 }}
                        style={StyleSheet.absoluteFill}
                        pointerEvents="none"
                      />
                      <View
                        pointerEvents="none"
                        style={[
                          styles.entryCorner,
                          {
                            borderColor: withAlpha(
                              entryAccent.edgeBright,
                              0.48,
                            ),
                          },
                        ]}
                      />

                      <View
                        style={[
                          styles.entryBadge,
                          compact && styles.entryBadgeCompact,
                          {
                            backgroundColor: entryAccent.crestTop,
                            borderColor: entryAccent.edge,
                          },
                        ]}
                      >
                        <View
                          style={[
                            styles.entryGlyph,
                            compact && styles.entryGlyphCompact,
                          ]}
                        >
                          <entry.glyph
                            color={entryAccent.title}
                            accent={entryAccent}
                          />
                        </View>
                      </View>

                      <View style={styles.entryText}>
                        <Text
                          style={[
                            styles.entryKicker,
                            { color: entryAccent.titleSoft },
                          ]}
                          numberOfLines={1}
                          maxFontSizeMultiplier={1.1}
                        >
                          {entry.kicker}
                        </Text>
                        <Text
                          style={[
                            styles.entryTitle,
                            compact && styles.entryTitleCompact,
                            { color: entryAccent.title },
                          ]}
                          numberOfLines={1}
                          maxFontSizeMultiplier={1.1}
                        >
                          {entry.title}
                        </Text>
                        <Text
                          style={styles.entryDescription}
                          numberOfLines={2}
                          maxFontSizeMultiplier={1.1}
                        >
                          {entry.description}
                        </Text>
                      </View>

                      <View
                        style={[
                          styles.entryArrow,
                          {
                            borderColor: withAlpha(entryAccent.edge, 0.6),
                            backgroundColor: withAlpha(
                              entryAccent.crestBottom,
                              0.6,
                            ),
                          },
                        ]}
                      >
                        <ChevronRight color={entryAccent.title} size={9} />
                      </View>
                    </LinearGradient>
                  </Pressable>
                );
              })}
            </View>

            <View style={[styles.footer, compact && styles.footerCompact]}>
              <View style={styles.savedDot} />
              <Text style={styles.footerText}>
                GUARDADO EN TU DISPOSITIVO
              </Text>
            </View>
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
  },
  page: {
    flexGrow: 1,
    width: '100%',
    maxWidth: 460,
    paddingHorizontal: 18,
    paddingTop: 8,
    paddingBottom: 10,
  },
  pageCompact: {
    paddingHorizontal: 16,
    paddingTop: 5,
    paddingBottom: 8,
  },
  header: {
    alignItems: 'center',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 1,
  },
  titleBlock: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  logoTop: {
    fontFamily: fonts.display,
    fontSize: 40,
    lineHeight: 41,
    letterSpacing: 1.1,
    color: '#F3E6C9',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.9)',
    textShadowOffset: { width: 0, height: 2.5 },
    textShadowRadius: 2,
    marginBottom: -6,
  },
  logoTopCompact: {
    fontSize: 33,
    lineHeight: 34,
    letterSpacing: 0.9,
    marginBottom: -5,
  },
  logoBottom: {
    fontFamily: fonts.display,
    fontSize: 49,
    lineHeight: 48,
    letterSpacing: 2,
    color: '#EDBF66',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.9)',
    textShadowOffset: { width: 0, height: 2.5 },
    textShadowRadius: 2,
    paddingHorizontal: 3,
  },
  logoBottomCompact: {
    fontSize: 41,
    lineHeight: 40,
    letterSpacing: 1.7,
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
    maxWidth: 52,
  },
  subtitle: {
    fontFamily: fonts.labelSoft,
    fontSize: 9.2,
    letterSpacing: 2.2,
    color: '#C9B68C',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.7)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
  subtitleCompact: {
    fontSize: 8.4,
    letterSpacing: 1.8,
  },
  playerSlot: {
    alignItems: 'center',
    marginTop: 12,
  },
  playerSlotCompact: {
    marginTop: 9,
  },
  entriesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 16,
    marginBottom: 10,
    paddingHorizontal: 2,
  },
  entriesHeaderCompact: {
    marginTop: 12,
    marginBottom: 8,
  },
  entriesRule: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(167, 123, 61, 0.35)',
  },
  entriesKicker: {
    fontFamily: fonts.label,
    fontSize: 8.2,
    letterSpacing: 2.1,
    color: '#C6B58F',
  },
  entries: {
    gap: 11,
  },
  entriesCompact: {
    gap: 8,
  },
  entryShadow: {
    backgroundColor: '#0A0D0B',
    shadowOpacity: 0.42,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 7 },
    elevation: 8,
  },
  entryPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.985 }],
  },
  entry: {
    minHeight: 104,
    borderRadius: 21,
    borderWidth: 1.3,
    overflow: 'hidden',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  entryCompact: {
    minHeight: 82,
    borderRadius: 18,
    gap: 9,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  entryCorner: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 13,
    height: 13,
    borderTopWidth: 1.2,
    borderRightWidth: 1.2,
    borderTopRightRadius: 5,
  },
  entryBadge: {
    width: 62,
    height: 62,
    borderRadius: 31,
    borderWidth: 1.3,
    alignItems: 'center',
    justifyContent: 'center',
  },
  entryBadgeCompact: {
    width: 51,
    height: 51,
    borderRadius: 26,
  },
  entryGlyph: {
    width: 35,
    height: 35,
  },
  entryGlyphCompact: {
    width: 29,
    height: 29,
  },
  entryText: {
    flex: 1,
    minWidth: 0,
  },
  entryKicker: {
    fontFamily: fonts.label,
    fontSize: 7.6,
    letterSpacing: 1.7,
  },
  entryTitle: {
    fontFamily: fonts.display,
    fontSize: 31,
    lineHeight: 35,
    letterSpacing: 0.8,
    marginTop: 1,
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 2,
  },
  entryTitleCompact: {
    fontSize: 26,
    lineHeight: 30,
  },
  entryDescription: {
    fontFamily: fonts.body,
    fontSize: 10.6,
    lineHeight: 15.5,
    color: '#CFC3AD',
    marginTop: 1,
  },
  entryArrow: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 'auto',
    paddingTop: 16,
    paddingBottom: 2,
  },
  footerCompact: {
    paddingTop: 10,
  },
  savedDot: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#7CB072',
    shadowColor: '#7CB072',
    shadowOpacity: 0.7,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 0 },
  },
  footerText: {
    fontFamily: fonts.labelSoft,
    fontSize: 8.2,
    letterSpacing: 1.3,
    color: '#9C927D',
    textTransform: 'uppercase',
  },
});
