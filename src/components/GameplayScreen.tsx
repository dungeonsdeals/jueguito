import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';

import { ACCENTS } from '../accents';
import { colors, fonts, withAlpha } from '../theme';
import { CardsBadge, CardsGuide } from './CardsGuide';
import { MedievalBackdrop } from './MedievalBackdrop';
import { ScreenTopBar } from './ScreenTopBar';

interface GameplayScreenProps {
  combatOpen: boolean;
  cardsOpen: boolean;
  onOpenCombat: () => void;
  onCloseCombat: () => void;
  onOpenCards: () => void;
  onCloseCards: () => void;
  onBackToHub: () => void;
}

const PLAY_ACCENT = ACCENTS.ember;
const COMBAT_ACCENT = ACCENTS.ember;
const CARDS_ACCENT = ACCENTS.gold;
const MOSS = ACCENTS.moss;
const TIDE = ACCENTS.tide;

function Diamond({ color, size = 6 }: { color: string; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 12 12">
      <Path d="M6 0.8 L11.2 6 L6 11.2 L0.8 6 Z" fill={color} />
    </Svg>
  );
}

function ChevronRight({ color, size = 8 }: { color: string; size?: number }) {
  return (
    <Svg width={size} height={size * 1.55} viewBox="0 0 8 14">
      <Path
        d="M1.6 1.6 L6.4 7 L1.6 12.4"
        fill="none"
        stroke={color}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Espadas cruzadas: emblema de Combate. */
function SwordsGlyph({ color, accent }: { color: string; accent: typeof ACCENTS.ember }) {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 32 32">
      <Path
        d="M5.8 26.2 L24.8 6.2 M26.2 26.2 L7.2 6.2"
        fill="none"
        stroke={color}
        strokeWidth="2.7"
        strokeLinecap="round"
      />
      <Path
        d="M7.6 18.8 L12.8 24 M24.4 18.8 L19.2 24"
        fill="none"
        stroke={accent.edgeBright}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <Circle cx="25.2" cy="5.8" r="1.6" fill={accent.edgeBright} />
      <Circle cx="6.8" cy="5.8" r="1.6" fill={accent.edgeBright} />
      <Circle cx="5.4" cy="26.6" r="1.7" fill={accent.edgeBright} />
      <Circle cx="26.6" cy="26.6" r="1.7" fill={accent.edgeBright} />
    </Svg>
  );
}

/** Escudo pequeño para el título Combate de la lista. */
function CombatBadge({ large = false }: { large?: boolean }) {
  return (
    <View
      style={[
        styles.combatBadge,
        large && styles.combatBadgeLarge,
        {
          backgroundColor: COMBAT_ACCENT.bannerTop,
          borderColor: COMBAT_ACCENT.edge,
          shadowColor: COMBAT_ACCENT.glow,
        },
      ]}
    >
      <View style={large ? styles.combatGlyphLarge : styles.combatGlyph}>
        <SwordsGlyph color={COMBAT_ACCENT.title} accent={COMBAT_ACCENT} />
      </View>
    </View>
  );
}

function RuleBullet({
  index,
  children,
}: {
  index: number;
  children: React.ReactNode;
}) {
  return (
    <View style={styles.ruleRow}>
      <View style={styles.ruleNumber}>
        <Text style={styles.ruleNumberText}>{index}</Text>
      </View>
      <Text style={styles.ruleText}>{children}</Text>
    </View>
  );
}

function Term({ children }: { children: React.ReactNode }) {
  return <Text style={styles.term}>{children}</Text>;
}

function RollBox({
  label,
  value,
  accent = COMBAT_ACCENT,
}: {
  label: string;
  value: string;
  accent?: typeof ACCENTS.ember;
}) {
  return (
    <View
      style={[
        styles.rollBox,
        {
          backgroundColor: accent.bannerTop,
          borderColor: accent.edge,
        },
      ]}
    >
      <Text style={[styles.rollBoxLabel, { color: accent.titleSoft }]}>
        {label}
      </Text>
      <Text style={[styles.rollBoxValue, { color: accent.title }]}>
        {value}
      </Text>
    </View>
  );
}

function ResultChip({
  text,
  tone,
}: {
  text: string;
  tone: 'success' | 'fail' | 'neutral';
}) {
  const palette =
    tone === 'success' ? MOSS : tone === 'fail' ? COMBAT_ACCENT : TIDE;
  return (
    <View
      style={[
        styles.resultChip,
        {
          backgroundColor: palette.bannerTop,
          borderColor: palette.edge,
        },
      ]}
    >
      <Diamond color={palette.title} size={5} />
      <Text style={[styles.resultChipText, { color: palette.title }]}>
        {text}
      </Text>
    </View>
  );
}

function QuickFact({
  value,
  label,
  accent,
}: {
  value: string;
  label: string;
  accent: typeof ACCENTS.ember;
}) {
  return (
    <View
      style={[
        styles.fact,
        {
          borderColor: withAlpha(accent.edge, 0.5),
          backgroundColor: withAlpha(accent.crestBottom, 0.55),
        },
      ]}
    >
      <Text style={[styles.factValue, { color: accent.title }]}>{value}</Text>
      <Text style={styles.factLabel}>{label}</Text>
    </View>
  );
}

/** Pantalla «Jugabilidad»: lista de temas y la descripción completa de Combate. */
export function GameplayScreen({
  combatOpen,
  cardsOpen,
  onOpenCombat,
  onCloseCombat,
  onOpenCards,
  onCloseCards,
  onBackToHub,
}: GameplayScreenProps) {
  const { width } = useWindowDimensions();
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const horizontalPadding = width < 360 ? 14 : width < 374 ? 16 : 18;
  const accent = cardsOpen
    ? CARDS_ACCENT
    : combatOpen
      ? COMBAT_ACCENT
      : PLAY_ACCENT;

  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }, [combatOpen, cardsOpen]);

  return (
    <View style={styles.root} testID="gameplay-screen">
      <MedievalBackdrop glowColor={accent.glow} />

      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <ScrollView
          ref={scrollRef}
          style={styles.scroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          bounces={false}
          overScrollMode="never"
        >
          <View style={[styles.page, { paddingHorizontal: horizontalPadding }]}>
            {cardsOpen ? (
              <>
                <ScreenTopBar
                  onBack={onCloseCards}
                  backLabel="VOLVER"
                  backAccessibilityLabel="Volver a los temas de Jugabilidad"
                  backTestID="cards-back"
                />

                <CardsGuide onBack={onCloseCards} />
              </>
            ) : combatOpen ? (
              <>
                <ScreenTopBar
                  onBack={onCloseCombat}
                  backLabel="VOLVER"
                  backAccessibilityLabel="Volver a los temas de Jugabilidad"
                  backTestID="combat-back"
                />

                <View style={styles.combatHero} testID="combat-detail">
                  <CombatBadge large />
                  <View style={styles.eyebrowRow}>
                    <Diamond color={COMBAT_ACCENT.titleSoft} size={5} />
                    <Text
                      style={[styles.eyebrow, { color: COMBAT_ACCENT.titleSoft }]}
                    >
                      JUGABILIDAD
                    </Text>
                    <Diamond color={COMBAT_ACCENT.titleSoft} size={5} />
                  </View>
                  <Text
                    style={styles.combatTitle}
                    testID="combat-title"
                    accessibilityRole="header"
                    maxFontSizeMultiplier={1.08}
                  >
                    Combate
                  </Text>
                  <Text style={styles.combatSub}>
                    DADOS DE PRESICIÓN · D12 Y D20
                  </Text>
                </View>

                <View
                  testID="combat-section-intro"
                  style={[
                    styles.sectionCard,
                    {
                      borderColor: withAlpha(COMBAT_ACCENT.border, 0.72),
                      backgroundColor: 'rgba(11, 15, 12, 0.8)',
                    },
                  ]}
                >
                  <View style={styles.sectionHeadingRow}>
                    <Diamond color={COMBAT_ACCENT.titleSoft} size={7} />
                    <Text
                      style={[
                        styles.sectionHeading,
                        { color: COMBAT_ACCENT.title },
                      ]}
                    >
                      AL DESARROLLAR UN COMBATE
                    </Text>
                    <Diamond color={COMBAT_ACCENT.titleSoft} size={7} />
                  </View>

                  <View style={styles.rules}>
                    <RuleBullet index={1}>
                      El jugador que tenga el turno tendrá la ventaja y atacará
                      de primero.
                    </RuleBullet>

                    <RuleBullet index={2}>
                      Si es contra un NPC, un esbirro u otro jugador, el jugador
                      lanza el <Term>dado de PRESICIÓN</Term>: <Term>D12</Term>.
                      Si supera los puntos de defensa del contrincante, lanza
                      daño (de cada personaje). Los hechizos deben superar la
                      defensa mágica del objetivo.
                    </RuleBullet>

                    <RuleBullet index={3}>
                      Si el dado de PRESICIÓN no supera los puntos de defensa, el
                      contrincante accionará su daño directamente.
                    </RuleBullet>

                    <RuleBullet index={4}>
                      Los jugadores tienen en su haber objetos, armas
                      adicionales y hechizos.
                    </RuleBullet>

                    <RuleBullet index={5}>
                      En combate contra jugadores, los objetos, armas y hechizos
                      se pueden usar reemplazando el «ataque». Contra NPC y
                      esbirros, se pueden usar ambos al pasar el dado de
                      PRESICIÓN: <Term>ataque + otro</Term>.
                    </RuleBullet>
                  </View>
                </View>

                <View style={styles.factsGrid}>
                  <QuickFact
                    value="D12"
                    label="PRESICIÓN contra NPC, esbirros y jugadores"
                    accent={COMBAT_ACCENT}
                  />
                  <QuickFact
                    value="D20"
                    label="PRESICIÓN cuando el rival es un jefe"
                    accent={ACCENTS.gold}
                  />
                  <QuickFact
                    value="DEFENSA MÁGICA"
                    label="Los hechizos deben superarla"
                    accent={TIDE}
                  />
                  <QuickFact
                    value="ATAQUE + OTRO"
                    label="Contra NPC y esbirros, tras pasar la PRESICIÓN"
                    accent={MOSS}
                  />
                </View>

                <View
                  testID="combat-section-boss"
                  style={[
                    styles.bossCard,
                    {
                      borderColor: withAlpha(ACCENTS.violet.edge, 0.62),
                      backgroundColor: withAlpha(ACCENTS.violet.bannerTop, 0.52),
                    },
                  ]}
                >
                  <View style={styles.bossHeader}>
                    <View
                      style={[
                        styles.bossIcon,
                        {
                          backgroundColor: ACCENTS.violet.crestTop,
                          borderColor: ACCENTS.violet.edge,
                        },
                      ]}
                    >
                      <Text style={styles.bossIconText}>D20</Text>
                    </View>
                    <Text
                      style={[
                        styles.bossTitle,
                        { color: ACCENTS.violet.title },
                      ]}
                    >
                      CONTRA JEFES
                    </Text>
                  </View>
                  <Text style={styles.bossText}>
                    El dado de PRESICIÓN pasa a ser un <Term>D20</Term>. En caso
                    de que entren varios jugadores a la batalla, tomarán turnos
                    según su dado de PRESICIÓN; el jefe también lanzará su dado
                    de PRESICIÓN y se ordenarán por ataques.
                  </Text>
                </View>

                <View style={styles.examplesHeadingRow}>
                  <View style={styles.examplesRule} />
                  <Diamond color={COMBAT_ACCENT.titleSoft} size={6} />
                  <Text style={styles.examplesHeading}>EJEMPLOS</Text>
                  <Diamond color={COMBAT_ACCENT.titleSoft} size={6} />
                  <View style={styles.examplesRule} />
                </View>

                <View
                  testID="combat-example-skeleton"
                  style={[
                    styles.exampleCard,
                    {
                      borderColor: withAlpha(COMBAT_ACCENT.border, 0.7),
                      backgroundColor: 'rgba(11, 15, 12, 0.82)',
                    },
                  ]}
                >
                  <View style={styles.exampleHeader}>
                    <View style={styles.exampleNumber}>
                      <Text style={styles.exampleNumberText}>1</Text>
                    </View>
                    <Text style={styles.exampleTitle}>
                      Batalla vs un esbirro
                    </Text>
                  </View>

                  <Text style={styles.exampleText}>
                    El caballero entra a una dungeon y se encuentra con un
                    esqueleto hostil. Lanza el dado de PRESICIÓN:
                  </Text>

                  <View style={styles.rollRow}>
                    <RollBox label="D12" value="= 8" />
                    <RollBox
                      label="DEFENSA DEL ESQUELETO"
                      value="5"
                      accent={ACCENTS.stone}
                    />
                    <ResultChip text="PASA" tone="success" />
                  </View>
                  <Text style={styles.exampleOutcome}>
                    Ataque efectivo. Daño fijo + modificador por esbirro:
                  </Text>

                  <View
                    style={[
                      styles.formulaBox,
                      {
                        borderColor: withAlpha(MOSS.edge, 0.55),
                        backgroundColor: withAlpha(MOSS.crestBottom, 0.56),
                      },
                    ]}
                  >
                    <Text style={styles.formulaText}>
                      3 de daño fijo + D4 = 4 → 7 de daño total
                    </Text>
                  </View>

                  <View style={styles.finalRow}>
                    <Text style={styles.finalText}>
                      Vida del esqueleto: 5.
                    </Text>
                    <ResultChip text="MUERE" tone="success" />
                  </View>
                </View>

                <View
                  testID="combat-example-marquis"
                  style={[
                    styles.exampleCard,
                    {
                      borderColor: withAlpha(TIDE.border, 0.7),
                      backgroundColor: 'rgba(11, 15, 12, 0.82)',
                    },
                  ]}
                >
                  <View style={styles.exampleHeader}>
                    <View
                      style={[
                        styles.exampleNumber,
                        { backgroundColor: TIDE.crestTop, borderColor: TIDE.edge },
                      ]}
                    >
                      <Text
                        style={[styles.exampleNumberText, { color: TIDE.title }]}
                      >
                        2
                      </Text>
                    </View>
                    <Text style={styles.exampleTitle}>
                      Batalla vs otro jugador
                    </Text>
                  </View>

                  <Text style={styles.exampleText}>
                    El caballero cae en la casilla del marqués y decide retarlo
                    a una batalla. Lanza el dado de PRESICIÓN:
                  </Text>

                  <View style={styles.rollRow}>
                    <RollBox label="D12" value="= 4" />
                    <RollBox
                      label="DEFENSA DEL MARQUÉS OSCURO"
                      value="6"
                      accent={ACCENTS.stone}
                    />
                    <ResultChip text="NO PASA" tone="fail" />
                  </View>

                  <Text style={styles.exampleOutcome}>
                    Ataque inefectivo. El marqués contraataca:
                  </Text>
                  <View
                    style={[
                      styles.formulaBox,
                      {
                        borderColor: withAlpha(COMBAT_ACCENT.edge, 0.55),
                        backgroundColor: withAlpha(COMBAT_ACCENT.crestBottom, 0.56),
                      },
                    ]}
                  >
                    <Text style={styles.formulaText}>4 de daño fijo</Text>
                  </View>

                  <View style={styles.finalRow}>
                    <Text style={styles.finalText}>
                      Vida del caballero: 15; decide utilizar 1 PArm.
                    </Text>
                    <ResultChip text="FIN" tone="neutral" />
                  </View>
                  <Text style={styles.exampleClosing}>Termina la batalla.</Text>
                </View>

                <Pressable
                  onPress={onCloseCombat}
                  accessibilityRole="button"
                  accessibilityLabel="Volver a los temas de Jugabilidad"
                  testID="combat-back-bottom"
                  style={({ pressed }) => [
                    styles.bottomWrap,
                    pressed && styles.pressed,
                  ]}
                >
                  <LinearGradient
                    colors={['#F2D489', '#CA9A4C', '#A57437']}
                    locations={[0, 0.55, 1]}
                    start={{ x: 0.5, y: 0 }}
                    end={{ x: 0.5, y: 1 }}
                    style={styles.bottomButton}
                  >
                    <Text style={styles.bottomButtonText}>
                      VOLVER A JUGABILIDAD
                    </Text>
                  </LinearGradient>
                </Pressable>
              </>
            ) : (
              <>
                <ScreenTopBar
                  onBack={onBackToHub}
                  backLabel="VOLVER"
                  backAccessibilityLabel="Volver a la sala principal"
                  backTestID="gameplay-back"
                />

                <View style={styles.hero}>
                  <View style={styles.eyebrowRow}>
                    <Diamond color={PLAY_ACCENT.titleSoft} size={5} />
                    <Text
                      style={[styles.eyebrow, { color: PLAY_ACCENT.titleSoft }]}
                    >
                      JUGABILIDAD
                    </Text>
                    <Diamond color={PLAY_ACCENT.titleSoft} size={5} />
                  </View>
                  <Text
                    style={styles.heroTitle}
                    testID="gameplay-title"
                    accessibilityRole="header"
                    maxFontSizeMultiplier={1.08}
                  >
                    Jugabilidad
                  </Text>
                  <Text style={styles.heroSub}>REGLAS DE LA MAZMORRA</Text>
                  <Text style={styles.heroDescription}>
                    Consulta las reglas de la partida. Elige un título para leer
                    su descripción.
                  </Text>
                </View>

                <View style={styles.listLabelRow}>
                  <View style={styles.listRule} />
                  <Text style={styles.listLabel}>CONTENIDO</Text>
                  <View style={styles.listRule} />
                </View>

                <Pressable
                  onPress={onOpenCombat}
                  accessibilityRole="button"
                  accessibilityLabel="1* Combate. Dados de PRESICIÓN, ataques, hechizos y jefes. Ver descripción"
                  testID="gameplay-combate"
                  style={({ pressed }) => [
                    styles.entryShadow,
                    pressed && styles.entryPressed,
                  ]}
                >
                  <LinearGradient
                    colors={['#3B2118', '#1A1511', '#0D100D']}
                    locations={[0, 0.5, 1]}
                    style={[
                      styles.entry,
                      { borderColor: COMBAT_ACCENT.border },
                    ]}
                  >
                    <View
                      pointerEvents="none"
                      style={[
                        styles.entryCorner,
                        { borderColor: withAlpha(COMBAT_ACCENT.edgeBright, 0.45) },
                      ]}
                    />

                    <View style={styles.entryTopRow}>
                      <View
                        style={[
                          styles.entryNumber,
                          {
                            backgroundColor: COMBAT_ACCENT.crestTop,
                            borderColor: COMBAT_ACCENT.edge,
                          },
                        ]}
                      >
                        <Text style={styles.entryNumberText}>1*</Text>
                      </View>
                      <CombatBadge />
                    </View>

                    <View style={styles.entryBottomRow}>
                      <View style={styles.entryTextBlock}>
                        <Text
                          style={[
                            styles.entryTitle,
                            { color: COMBAT_ACCENT.title },
                          ]}
                          maxFontSizeMultiplier={1.1}
                        >
                          Combate
                        </Text>
                        <Text style={styles.entryDescription}>
                          Dados de PRESICIÓN, ataques, hechizos y jefes.
                        </Text>
                      </View>
                      <View style={styles.entryArrow}>
                        <ChevronRight
                          color={COMBAT_ACCENT.title}
                          size={9}
                        />
                      </View>
                    </View>
                  </LinearGradient>
                </Pressable>

                <Pressable
                  onPress={onOpenCards}
                  accessibilityRole="button"
                  accessibilityLabel="2* Cartas. Principales y secundarias. Ver descripción"
                  testID="gameplay-cartas"
                  style={({ pressed }) => [
                    styles.entryShadow,
                    styles.entrySpacing,
                    pressed && styles.entryPressed,
                  ]}
                >
                  <LinearGradient
                    colors={['#3A2F18', '#1A1710', '#0D100D']}
                    locations={[0, 0.5, 1]}
                    style={[
                      styles.entry,
                      { borderColor: CARDS_ACCENT.border },
                    ]}
                  >
                    <View
                      pointerEvents="none"
                      style={[
                        styles.entryCorner,
                        { borderColor: withAlpha(CARDS_ACCENT.edgeBright, 0.45) },
                      ]}
                    />

                    <View style={styles.entryTopRow}>
                      <View
                        style={[
                          styles.entryNumber,
                          {
                            backgroundColor: CARDS_ACCENT.crestTop,
                            borderColor: CARDS_ACCENT.edge,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.entryNumberText,
                            { color: CARDS_ACCENT.title },
                          ]}
                        >
                          2*
                        </Text>
                      </View>
                      <CardsBadge />
                    </View>

                    <View style={styles.entryBottomRow}>
                      <View style={styles.entryTextBlock}>
                        <Text
                          style={[
                            styles.entryTitle,
                            { color: CARDS_ACCENT.title },
                          ]}
                          maxFontSizeMultiplier={1.1}
                        >
                          Cartas
                        </Text>
                        <Text style={styles.entryDescription}>
                          Principales y secundarias: hechizos, objetos, trampas,
                          fogatas, misiones, territorios, personajes, jefes y
                          esbirros.
                        </Text>
                      </View>
                      <View
                        style={[
                          styles.entryArrow,
                          {
                            borderColor: withAlpha(CARDS_ACCENT.edge, 0.65),
                            backgroundColor: withAlpha(
                              CARDS_ACCENT.crestBottom,
                              0.62,
                            ),
                          },
                        ]}
                      >
                        <ChevronRight color={CARDS_ACCENT.title} size={9} />
                      </View>
                    </View>
                  </LinearGradient>
                </Pressable>

                <Text style={styles.listFootnote}>
                  Toca «Combate» o «Cartas» para ver la explicación completa y
                  sus ejemplos.
                </Text>
              </>
            )}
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
    paddingTop: 4,
    paddingBottom: 12,
  },
  page: {
    width: '100%',
    maxWidth: 460,
  },
  pressed: {
    opacity: 0.86,
    transform: [{ scale: 0.98 }],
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
  hero: {
    alignItems: 'center',
    paddingTop: 14,
    paddingBottom: 18,
  },
  heroTitle: {
    fontFamily: fonts.display,
    fontSize: 46,
    lineHeight: 50,
    letterSpacing: 1.1,
    color: '#F4E2BB',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.85)',
    textShadowOffset: { width: 0, height: 2.5 },
    textShadowRadius: 2,
    marginTop: 2,
  },
  heroSub: {
    fontFamily: fonts.label,
    fontSize: 9.5,
    letterSpacing: 2.1,
    color: '#D9B36E',
    marginTop: 3,
    textAlign: 'center',
  },
  heroDescription: {
    fontFamily: fonts.body,
    fontSize: 11.5,
    lineHeight: 17,
    color: '#BDB19A',
    textAlign: 'center',
    marginTop: 8,
    paddingHorizontal: 8,
  },
  listLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
  },
  listRule: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(167, 123, 61, 0.36)',
  },
  listLabel: {
    fontFamily: fonts.label,
    fontSize: 8.4,
    letterSpacing: 2.2,
    color: '#C6B58F',
  },
  entryShadow: {
    borderRadius: 22,
    backgroundColor: '#0B0E0C',
    shadowColor: '#000000',
    shadowOpacity: 0.5,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 8 },
    elevation: 9,
  },
  entrySpacing: {
    marginTop: 12,
  },
  entryPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.985 }],
  },
  entry: {
    minHeight: 150,
    borderRadius: 22,
    borderWidth: 1.4,
    overflow: 'hidden',
    paddingHorizontal: 15,
    paddingTop: 13,
    paddingBottom: 14,
    justifyContent: 'space-between',
  },
  entryCorner: {
    position: 'absolute',
    top: 7,
    right: 7,
    width: 15,
    height: 15,
    borderTopWidth: 1.3,
    borderRightWidth: 1.3,
    borderTopRightRadius: 6,
  },
  entryTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  entryNumber: {
    minWidth: 42,
    height: 31,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
  },
  entryNumberText: {
    fontFamily: fonts.number,
    fontSize: 14,
    lineHeight: 19,
    color: '#FAD6BC',
    includeFontPadding: false,
  },
  combatBadge: {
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
  combatBadgeLarge: {
    width: 68,
    height: 68,
    borderRadius: 34,
    marginBottom: 8,
  },
  combatGlyph: {
    width: 32,
    height: 32,
  },
  combatGlyphLarge: {
    width: 38,
    height: 38,
  },
  entryBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 10,
  },
  entryTextBlock: {
    flex: 1,
    minWidth: 0,
  },
  entryTitle: {
    fontFamily: fonts.display,
    fontSize: 34,
    lineHeight: 37,
    letterSpacing: 0.8,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 2,
  },
  entryDescription: {
    fontFamily: fonts.body,
    fontSize: 11.4,
    lineHeight: 17,
    color: '#CFC3AD',
    marginTop: 1,
  },
  entryArrow: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: withAlpha(COMBAT_ACCENT.edge, 0.65),
    backgroundColor: withAlpha(COMBAT_ACCENT.crestBottom, 0.62),
    alignItems: 'center',
    justifyContent: 'center',
  },
  listFootnote: {
    fontFamily: fonts.body,
    fontSize: 10.2,
    lineHeight: 15.5,
    color: '#A99C84',
    textAlign: 'center',
    marginTop: 14,
    paddingHorizontal: 12,
  },
  combatHero: {
    alignItems: 'center',
    paddingTop: 2,
    paddingBottom: 12,
  },
  combatTitle: {
    fontFamily: fonts.display,
    fontSize: 44,
    lineHeight: 48,
    letterSpacing: 1.2,
    color: '#FAD6BC',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.85)',
    textShadowOffset: { width: 0, height: 2.5 },
    textShadowRadius: 2,
    marginTop: 2,
  },
  combatSub: {
    fontFamily: fonts.label,
    fontSize: 8.8,
    letterSpacing: 2,
    color: COMBAT_ACCENT.titleSoft,
    marginTop: 2,
    textAlign: 'center',
  },
  sectionCard: {
    borderWidth: 1.1,
    borderRadius: 19,
    paddingHorizontal: 13,
    paddingTop: 12,
    paddingBottom: 13,
  },
  sectionHeadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    marginBottom: 11,
  },
  sectionHeading: {
    fontFamily: fonts.label,
    fontSize: 10.2,
    letterSpacing: 1.8,
    textAlign: 'center',
    flexShrink: 1,
  },
  rules: {
    gap: 9,
  },
  ruleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 9,
  },
  ruleNumber: {
    width: 21,
    height: 21,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: withAlpha(COMBAT_ACCENT.edge, 0.65),
    backgroundColor: withAlpha(COMBAT_ACCENT.crestTop, 0.85),
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1.5,
  },
  ruleNumberText: {
    fontFamily: fonts.label,
    fontSize: 9.2,
    color: COMBAT_ACCENT.title,
  },
  ruleText: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 12.35,
    lineHeight: 19.8,
    letterSpacing: 0.12,
    color: '#DDD2BC',
  },
  term: {
    fontFamily: fonts.labelSoft,
    fontSize: 11.4,
    letterSpacing: 0.4,
    color: '#F8D7AD',
  },
  factsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 8,
    marginTop: 10,
  },
  fact: {
    width: '48.6%',
    borderWidth: 1,
    borderRadius: 13,
    paddingHorizontal: 10,
    paddingVertical: 9,
    minHeight: 70,
    justifyContent: 'center',
  },
  factValue: {
    fontFamily: fonts.label,
    fontSize: 10.2,
    letterSpacing: 1.1,
    lineHeight: 14,
  },
  factLabel: {
    fontFamily: fonts.body,
    fontSize: 9.7,
    lineHeight: 14,
    color: '#C5BAA6',
    marginTop: 3,
  },
  bossCard: {
    borderWidth: 1.1,
    borderRadius: 18,
    paddingHorizontal: 13,
    paddingTop: 11,
    paddingBottom: 13,
    marginTop: 10,
  },
  bossHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  bossIcon: {
    minWidth: 38,
    height: 25,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  bossIconText: {
    fontFamily: fonts.label,
    fontSize: 9.4,
    letterSpacing: 0.8,
    color: '#EBD9F7',
  },
  bossTitle: {
    fontFamily: fonts.label,
    fontSize: 11.4,
    letterSpacing: 2,
  },
  bossText: {
    fontFamily: fonts.body,
    fontSize: 12.35,
    lineHeight: 19.8,
    letterSpacing: 0.12,
    color: '#E4D9E9',
  },
  examplesHeadingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 18,
    marginBottom: 10,
  },
  examplesRule: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(167, 123, 61, 0.38)',
  },
  examplesHeading: {
    fontFamily: fonts.display,
    fontSize: 22,
    lineHeight: 25,
    letterSpacing: 2,
    color: '#F4E2BB',
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 0, height: 1.5 },
    textShadowRadius: 1.5,
  },
  exampleCard: {
    borderWidth: 1.1,
    borderRadius: 18,
    paddingHorizontal: 13,
    paddingTop: 12,
    paddingBottom: 13,
    marginBottom: 10,
  },
  exampleHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  exampleNumber: {
    width: 25,
    height: 25,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: COMBAT_ACCENT.edge,
    backgroundColor: COMBAT_ACCENT.crestTop,
    alignItems: 'center',
    justifyContent: 'center',
  },
  exampleNumberText: {
    fontFamily: fonts.label,
    fontSize: 10,
    color: COMBAT_ACCENT.title,
  },
  exampleTitle: {
    flex: 1,
    fontFamily: fonts.label,
    fontSize: 12.7,
    lineHeight: 17,
    letterSpacing: 0.7,
    color: '#F4E2BB',
  },
  exampleText: {
    fontFamily: fonts.body,
    fontSize: 12.2,
    lineHeight: 19.2,
    letterSpacing: 0.1,
    color: '#DDD2BD',
    marginBottom: 9,
  },
  rollRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'stretch',
    gap: 6,
    marginBottom: 8,
  },
  rollBox: {
    flexGrow: 1,
    flexBasis: 86,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 6,
    justifyContent: 'center',
    minHeight: 48,
  },
  rollBoxLabel: {
    fontFamily: fonts.label,
    fontSize: 7.1,
    letterSpacing: 0.95,
    lineHeight: 10,
  },
  rollBoxValue: {
    fontFamily: fonts.number,
    fontSize: 16,
    lineHeight: 21,
    includeFontPadding: false,
    marginTop: 1,
  },
  resultChip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 9,
    paddingVertical: 7,
    minHeight: 32,
    alignSelf: 'center',
  },
  resultChipText: {
    fontFamily: fonts.label,
    fontSize: 8.8,
    letterSpacing: 1.1,
  },
  exampleOutcome: {
    fontFamily: fonts.body,
    fontSize: 11.6,
    lineHeight: 17.5,
    color: '#CFC4B0',
    marginBottom: 6,
  },
  formulaBox: {
    borderWidth: 1,
    borderRadius: 11,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 8,
  },
  formulaText: {
    fontFamily: fonts.labelSoft,
    fontSize: 11.3,
    lineHeight: 17,
    letterSpacing: 0.3,
    color: '#F2E6CF',
    textAlign: 'center',
  },
  finalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  finalText: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 12.1,
    lineHeight: 18,
    color: '#E8DCC5',
  },
  exampleClosing: {
    fontFamily: fonts.labelSoft,
    fontSize: 10.6,
    lineHeight: 16,
    letterSpacing: 0.4,
    color: '#BFA97E',
    marginTop: 7,
  },
  bottomWrap: {
    marginTop: 7,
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
