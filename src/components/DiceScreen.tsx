import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import React, { useRef, useState } from 'react';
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
import Svg, { Circle, Path, Rect } from 'react-native-svg';

import { ACCENTS } from '../accents';
import { DICE, rollDie, type DieId, type DieSpec } from '../dice';
import { colors, fonts, withAlpha } from '../theme';
import type { CounterAccent } from '../types';
import { MedievalBackdrop } from './MedievalBackdrop';
import { ScreenTopBar } from './ScreenTopBar';

interface DiceScreenProps {
  fromCounters: boolean;
  onBack: () => void;
}

const DICE_ACCENT = ACCENTS.tide;

function Diamond({ color, size = 6 }: { color: string; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 12 12">
      <Path d="M6 0.8 L11.2 6 L6 11.2 L0.8 6 Z" fill={color} />
    </Svg>
  );
}

/** Dos dados dorados: emblema de la pantalla Dados. */
function DiceHeroGlyph({
  color,
  accent,
}: {
  color: string;
  accent: CounterAccent;
}) {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 32 32">
      <Path
        d="M6.4 4.6 H13.2 C14.6 4.6 15.7 5.7 15.7 7.1 V13.9 C15.7 15.3 14.6 16.4 13.2 16.4 H6.4 C5 16.4 3.9 15.3 3.9 13.9 V7.1 C3.9 5.7 5 4.6 6.4 4.6 Z"
        fill="none"
        stroke={accent.edgeBright}
        strokeWidth="1.8"
      />
      <Circle cx="7.4" cy="8.1" r="1.15" fill={accent.edgeBright} />
      <Circle cx="12.2" cy="12.9" r="1.15" fill={accent.edgeBright} />
      <Circle cx="12.2" cy="8.1" r="1.15" fill={accent.edgeBright} />
      <Path
        d="M19.2 12.4 H26.6 C28.1 12.4 29.3 13.6 29.3 15.1 V26.2 C29.3 27.7 28.1 28.9 26.6 28.9 H15.5 C14 28.9 12.8 27.7 12.8 26.2 V19.2"
        fill={withAlpha(color, 0.18)}
        stroke={color}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <Circle cx="17.1" cy="16.7" r="1.4" fill={color} />
      <Circle cx="25" cy="24.6" r="1.4" fill={color} />
      <Circle cx="21" cy="20.7" r="1.4" fill={color} />
      <Circle cx="25" cy="16.7" r="1.4" fill={accent.edgeBright} />
      <Circle cx="17.1" cy="24.6" r="1.4" fill={accent.edgeBright} />
    </Svg>
  );
}

/** Silueta de cada dado para su botón: triángulo, cubo, rombo, pentágono y hexágono. */
function DieShape({
  id,
  color,
  accent,
}: {
  id: DieId;
  color: string;
  accent: CounterAccent;
}) {
  const softFill = withAlpha(color, 0.16);
  const innerFill = withAlpha(accent.edgeBright, 0.3);

  if (id === 'd4') {
    return (
      <Svg width="100%" height="100%" viewBox="0 0 32 32">
        <Path
          d="M16 3.4 L28.8 26.6 H3.2 Z"
          fill={softFill}
          stroke={color}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <Path
          d="M16 10.8 L21.9 21.7 H10.1 Z"
          fill={innerFill}
          stroke={color}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </Svg>
    );
  }

  if (id === 'd6') {
    return (
      <Svg width="100%" height="100%" viewBox="0 0 32 32">
        <Rect
          x="4.6"
          y="4.6"
          width="22.8"
          height="22.8"
          rx="4.6"
          fill={softFill}
          stroke={color}
          strokeWidth="1.9"
        />
        <Circle cx="10.6" cy="10.6" r="1.55" fill={color} />
        <Circle cx="16" cy="16" r="1.55" fill={accent.edgeBright} />
        <Circle cx="21.4" cy="21.4" r="1.55" fill={color} />
      </Svg>
    );
  }

  if (id === 'd10') {
    return (
      <Svg width="100%" height="100%" viewBox="0 0 32 32">
        <Path
          d="M16 3 L27.2 12.1 L21.8 28.6 H10.2 L4.8 12.1 Z"
          fill={softFill}
          stroke={color}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <Path
          d="M16 8.2 L21.2 14.9 L16 24.2 L10.8 14.9 Z"
          fill={innerFill}
          stroke={color}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </Svg>
    );
  }

  if (id === 'd12') {
    return (
      <Svg width="100%" height="100%" viewBox="0 0 32 32">
        <Path
          d="M16 3 L28.4 12.3 L23.6 27.8 H8.4 L3.6 12.3 Z"
          fill={softFill}
          stroke={color}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <Path
          d="M16 9 L21.9 13.7 L19.7 21.4 H12.3 L10.1 13.7 Z"
          fill={innerFill}
          stroke={color}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </Svg>
    );
  }

  return (
    <Svg width="100%" height="100%" viewBox="0 0 32 32">
      <Path
        d="M16 2.8 L27.6 9.4 V22.6 L16 29.2 L4.4 22.6 V9.4 Z"
        fill={softFill}
        stroke={color}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <Path
        d="M16 9.2 L22.7 20.6 H9.3 Z"
        fill={innerFill}
        stroke={color}
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

interface RollResult {
  die: DieSpec;
  value: number;
}

/** Pantalla «Dados»: cinco dados (D4, D6, D10, D12 y D20) que se lanzan al tocarlos. */
export function DiceScreen({ fromCounters, onBack }: DiceScreenProps) {
  const { width, height } = useWindowDimensions();
  const compact = height < 730 || width < 376;
  const horizontalPadding = width < 360 ? 14 : width < 374 ? 16 : 18;
  const [lastRoll, setLastRoll] = useState<RollResult | null>(null);
  const [results, setResults] = useState<Partial<Record<DieId, number>>>({});
  const popScale = useRef(new Animated.Value(1)).current;
  const popOpacity = useRef(new Animated.Value(1)).current;

  const handleRoll = (die: DieSpec) => {
    const value = rollDie(die.sides);
    setLastRoll({ die, value });
    setResults((current) => ({ ...current, [die.id]: value }));

    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(
        () => undefined,
      );
    }

    popScale.setValue(0.62);
    popOpacity.setValue(0.25);
    const useNativeDriver = Platform.OS !== 'web';
    Animated.parallel([
      Animated.spring(popScale, {
        toValue: 1,
        speed: 20,
        bounciness: 10,
        useNativeDriver,
      }),
      Animated.timing(popOpacity, {
        toValue: 1,
        duration: 170,
        useNativeDriver,
      }),
    ]).start();
  };

  const renderDieButton = (die: DieSpec) => {
    const selected = lastRoll?.die.id === die.id;
    const lastValue = results[die.id];

    return (
      <Pressable
        key={die.id}
        onPress={() => handleRoll(die)}
        accessibilityRole="button"
        accessibilityLabel={`Lanzar dado ${die.label}, del 1 al ${die.sides}`}
        accessibilityState={{ selected }}
        aria-selected={selected}
        testID={`dice-button-${die.id}`}
        style={({ pressed }) => [
          styles.dieShadow,
          {
            borderRadius: compact ? 17 : 19,
            shadowColor: DICE_ACCENT.glow,
          },
          pressed && styles.diePressed,
        ]}
      >
        <LinearGradient
          colors={
            selected
              ? ['#284955', '#162C36', '#0B171D']
              : ['#1B2B34', '#121E25', '#0B1217']
          }
          locations={[0, 0.56, 1]}
          style={[
            styles.dieCard,
            compact && styles.dieCardCompact,
            {
              borderRadius: compact ? 17 : 19,
              borderColor: selected
                ? DICE_ACCENT.edgeBright
                : withAlpha(DICE_ACCENT.edge, 0.55),
            },
          ]}
        >
          {selected ? (
            <View
              pointerEvents="none"
              style={[
                StyleSheet.absoluteFill,
                styles.dieSelectedGlow,
                { backgroundColor: withAlpha(DICE_ACCENT.glow, 0.13) },
              ]}
            />
          ) : null}

          <View style={[styles.dieGlyph, compact && styles.dieGlyphCompact]}>
            <DieShape
              id={die.id}
              color={selected ? DICE_ACCENT.title : DICE_ACCENT.titleSoft}
              accent={DICE_ACCENT}
            />
          </View>
          <Text
            style={[
              styles.dieLabel,
              compact && styles.dieLabelCompact,
              { color: selected ? DICE_ACCENT.title : '#DCEEF4' },
            ]}
            numberOfLines={1}
            maxFontSizeMultiplier={1.1}
          >
            {die.label}
          </Text>
          <Text
            style={[styles.dieRange, compact && styles.dieRangeCompact]}
            numberOfLines={1}
          >
            1–{die.sides}
          </Text>

          {lastValue !== undefined ? (
            <View
              style={[
                styles.dieLastBadge,
                compact && styles.dieLastBadgeCompact,
                {
                  backgroundColor: DICE_ACCENT.pip,
                  borderColor: DICE_ACCENT.pipBright,
                },
              ]}
            >
              <Text
                testID={`dice-last-${die.id}`}
                style={styles.dieLastText}
                numberOfLines={1}
                maxFontSizeMultiplier={1.1}
              >
                {lastValue}
              </Text>
            </View>
          ) : null}
        </LinearGradient>
      </Pressable>
    );
  };

  return (
    <View style={styles.root} testID="dice-screen">
      <MedievalBackdrop glowColor={DICE_ACCENT.glow} />
      <LinearGradient
        colors={[
          withAlpha(DICE_ACCENT.glow, 0.14),
          withAlpha(DICE_ACCENT.glow, 0.03),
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
          <View style={[styles.page, { paddingHorizontal: horizontalPadding }]}>
            <ScreenTopBar
              onBack={onBack}
              backLabel={fromCounters ? 'VOLVER' : 'SALA'}
              backAccessibilityLabel={
                fromCounters
                  ? 'Volver a Contadores'
                  : 'Volver a la sala principal'
              }
              backTestID="dice-back"
            />

            <View style={[styles.hero, compact && styles.heroCompact]}>
              <View
                style={[
                  styles.heroBadge,
                  compact && styles.heroBadgeCompact,
                  {
                    backgroundColor: DICE_ACCENT.bannerTop,
                    borderColor: DICE_ACCENT.edge,
                    shadowColor: DICE_ACCENT.glow,
                  },
                ]}
              >
                <View
                  style={[
                    styles.heroGlyph,
                    compact && styles.heroGlyphCompact,
                  ]}
                >
                  <DiceHeroGlyph
                    color={DICE_ACCENT.title}
                    accent={DICE_ACCENT}
                  />
                </View>
              </View>

              <View style={styles.eyebrowRow}>
                <Diamond color={DICE_ACCENT.titleSoft} size={5} />
                <Text
                  style={[styles.eyebrow, { color: DICE_ACCENT.titleSoft }]}
                >
                  SALA PRINCIPAL
                </Text>
                <Diamond color={DICE_ACCENT.titleSoft} size={5} />
              </View>

              <Text
                style={[styles.title, compact && styles.titleCompact]}
                testID="dice-title"
                accessibilityRole="header"
                maxFontSizeMultiplier={1.08}
              >
                Dados
              </Text>
              <Text style={[styles.subtitle, compact && styles.subtitleCompact]}>
                D4 · D6 · D10 · D12 · D20
              </Text>
            </View>

            <View
              testID="dice-result"
              accessibilityLiveRegion="polite"
              aria-live="polite"
              style={[
                styles.resultShadow,
                {
                  borderRadius: compact ? 18 : 20,
                  shadowColor: DICE_ACCENT.glow,
                },
              ]}
            >
              <LinearGradient
                colors={['#24414D', '#132731', '#0A1319']}
                locations={[0, 0.52, 1]}
                style={[
                  styles.resultCard,
                  compact && styles.resultCardCompact,
                  {
                    borderRadius: compact ? 18 : 20,
                    borderColor: DICE_ACCENT.border,
                  },
                ]}
              >
                <View style={styles.resultHeader}>
                  <Diamond color={DICE_ACCENT.titleSoft} size={5} />
                  <Text
                    testID="dice-result-label"
                    style={[
                      styles.resultLabel,
                      { color: DICE_ACCENT.titleSoft },
                    ]}
                    numberOfLines={1}
                    maxFontSizeMultiplier={1.1}
                  >
                    {lastRoll
                      ? `RESULTADO · ${lastRoll.die.label}`
                      : 'RESULTADO'}
                  </Text>
                  <Diamond color={DICE_ACCENT.titleSoft} size={5} />
                </View>

                <Animated.Text
                  testID="dice-result-value"
                  accessibilityLabel={
                    lastRoll
                      ? `Resultado: ${lastRoll.value} en ${lastRoll.die.label}`
                      : 'Todavía no se ha lanzado ningún dado'
                  }
                  style={[
                    styles.resultValue,
                    compact && styles.resultValueCompact,
                    !lastRoll && styles.resultValueIdle,
                    {
                      opacity: popOpacity,
                      transform: [{ scale: popScale }],
                    },
                  ]}
                  maxFontSizeMultiplier={1.1}
                  numberOfLines={1}
                >
                  {lastRoll ? lastRoll.value : '?'}
                </Animated.Text>

                <Text
                  testID="dice-result-hint"
                  style={[
                    styles.resultHint,
                    compact && styles.resultHintCompact,
                  ]}
                  maxFontSizeMultiplier={1.15}
                >
                  {lastRoll
                    ? `Salió un ${lastRoll.value} en el ${lastRoll.die.label}.`
                    : 'Toca un dado para lanzarlo.'}
                </Text>
              </LinearGradient>
            </View>

            <View
              testID="dice-options"
              style={[styles.diceGrid, compact && styles.diceGridCompact]}
            >
              <View style={[styles.diceRow, compact && styles.diceRowCompact]}>
                {DICE.slice(0, 3).map(renderDieButton)}
              </View>
              <View style={[styles.diceRow, compact && styles.diceRowCompact]}>
                {DICE.slice(3).map(renderDieButton)}
              </View>
            </View>

            <Text
              testID="dice-help"
              style={[styles.help, compact && styles.helpCompact]}
              maxFontSizeMultiplier={1.2}
            >
              Cada dado devuelve un valor al azar entre 1 y su número de caras.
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
  },
  page: {
    flexGrow: 1,
    width: '100%',
    maxWidth: 460,
    paddingTop: 8,
    paddingBottom: 14,
  },
  hero: {
    alignItems: 'center',
    marginTop: 2,
  },
  heroCompact: {
    marginTop: 0,
  },
  heroBadge: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 1.3,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOpacity: 0.42,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  heroBadgeCompact: {
    width: 54,
    height: 54,
    borderRadius: 27,
  },
  heroGlyph: {
    width: 35,
    height: 35,
  },
  heroGlyphCompact: {
    width: 30,
    height: 30,
  },
  eyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginTop: 8,
  },
  eyebrow: {
    fontFamily: fonts.label,
    fontSize: 8.4,
    letterSpacing: 2.3,
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 58,
    lineHeight: 65,
    letterSpacing: 1.4,
    color: '#EAF6FA',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.9)',
    textShadowOffset: { width: 0, height: 2.5 },
    textShadowRadius: 2,
    marginTop: 1,
  },
  titleCompact: {
    fontSize: 47,
    lineHeight: 52,
    letterSpacing: 1.1,
    marginTop: 0,
  },
  subtitle: {
    fontFamily: fonts.label,
    fontSize: 9.6,
    letterSpacing: 2.5,
    color: DICE_ACCENT.titleSoft,
    textAlign: 'center',
    marginTop: 1,
  },
  subtitleCompact: {
    fontSize: 8.6,
    letterSpacing: 2,
  },
  resultShadow: {
    marginTop: 12,
    backgroundColor: '#081014',
    shadowOpacity: 0.4,
    shadowRadius: 11,
    shadowOffset: { width: 0, height: 6 },
    elevation: 7,
  },
  resultCard: {
    borderWidth: 1.3,
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingTop: 11,
    paddingBottom: 12,
    overflow: 'hidden',
  },
  resultCardCompact: {
    marginTop: 0,
    paddingTop: 8,
    paddingBottom: 9,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  resultLabel: {
    fontFamily: fonts.label,
    fontSize: 8.6,
    letterSpacing: 1.8,
    textAlign: 'center',
  },
  resultValue: {
    fontFamily: fonts.number,
    fontSize: 64,
    lineHeight: 70,
    color: DICE_ACCENT.title,
    textAlign: 'center',
    includeFontPadding: false,
    marginTop: 1,
    textShadowColor: 'rgba(0, 0, 0, 0.85)',
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 3,
  },
  resultValueCompact: {
    fontSize: 52,
    lineHeight: 57,
  },
  resultValueIdle: {
    color: withAlpha(DICE_ACCENT.titleSoft, 0.5),
  },
  resultHint: {
    fontFamily: fonts.body,
    fontSize: 11,
    lineHeight: 15,
    letterSpacing: 0.4,
    color: '#C8DDE4',
    textAlign: 'center',
    marginTop: 2,
  },
  resultHintCompact: {
    fontSize: 10,
    lineHeight: 14,
  },
  diceGrid: {
    marginTop: 14,
    gap: 10,
  },
  diceGridCompact: {
    marginTop: 10,
    gap: 8,
  },
  diceRow: {
    flexDirection: 'row',
    gap: 9,
  },
  diceRowCompact: {
    gap: 8,
  },
  dieShadow: {
    flex: 1,
    backgroundColor: '#080D10',
    shadowOpacity: 0.36,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 5 },
    elevation: 6,
  },
  diePressed: {
    opacity: 0.9,
    transform: [{ scale: 0.96 }],
  },
  dieCard: {
    borderWidth: 1.2,
    minHeight: 94,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 7,
    paddingBottom: 7,
    paddingHorizontal: 4,
    overflow: 'hidden',
  },
  dieCardCompact: {
    minHeight: 80,
    paddingTop: 5,
    paddingBottom: 5,
  },
  dieSelectedGlow: {
    borderRadius: 999,
  },
  dieGlyph: {
    width: 29,
    height: 29,
  },
  dieGlyphCompact: {
    width: 24,
    height: 24,
  },
  dieLabel: {
    fontFamily: fonts.display,
    fontSize: 27,
    lineHeight: 31,
    letterSpacing: 0.6,
    textAlign: 'center',
    includeFontPadding: false,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 0, height: 1.5 },
    textShadowRadius: 1.5,
    marginTop: 1,
  },
  dieLabelCompact: {
    fontSize: 23,
    lineHeight: 27,
  },
  dieRange: {
    fontFamily: fonts.body,
    fontSize: 8.6,
    lineHeight: 11,
    letterSpacing: 0.6,
    color: '#9BB9C4',
    textAlign: 'center',
  },
  dieRangeCompact: {
    fontSize: 8,
    lineHeight: 10,
  },
  dieLastBadge: {
    position: 'absolute',
    top: 5,
    right: 5,
    minWidth: 21,
    height: 21,
    borderRadius: 11,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  dieLastBadgeCompact: {
    top: 4,
    right: 4,
    minWidth: 19,
    height: 19,
    borderRadius: 10,
    paddingHorizontal: 3,
  },
  dieLastText: {
    fontFamily: fonts.label,
    fontSize: 8.5,
    lineHeight: 11,
    color: '#08141A',
    textAlign: 'center',
    includeFontPadding: false,
  },
  help: {
    fontFamily: fonts.body,
    fontSize: 9.4,
    lineHeight: 14,
    letterSpacing: 0.35,
    color: '#A9BDC4',
    textAlign: 'center',
    marginTop: 13,
    paddingHorizontal: 8,
  },
  helpCompact: {
    fontSize: 8.8,
    lineHeight: 13,
    marginTop: 10,
  },
});
