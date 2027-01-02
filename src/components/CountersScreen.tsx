import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';

import { ACCENTS } from '../accents';
import {
  COUNTERS,
  SIMPATIA_COUNTER,
  STAT_COUNTERS,
} from '../counters';
import {
  MISSION_BOXES,
  type MissionBoxId,
  type MissionBoxSelection,
} from '../missions';
import { getPlayerConfig } from '../players';
import type { Property } from '../properties';
import { colors, fonts, withAlpha } from '../theme';
import type {
  CardSize,
  CounterKey,
  CounterValues,
  PlayerNumber,
} from '../types';
import type {
  VictoryChoiceId,
  VictorySelection,
  VictoryTitleId,
} from '../victory';
import { CitiesDialog } from './CitiesDialog';
import { CounterArrowButton, CounterCard } from './CounterCard';
import { MedievalBackdrop } from './MedievalBackdrop';
import { PlayerBar } from './PlayerBar';
import { StatCounterCard } from './StatCounterCard';
import { Torch } from './Torch';
import { VictoryMenu } from './VictoryMenu';

const DICE_ACCENT = ACCENTS.tide;

interface CountersScreenProps {
  player: PlayerNumber;
  values: CounterValues;
  size: CardSize;
  selectedProperty: Property | null;
  propertyMenuOpen: boolean;
  modifiersOpen: boolean;
  victorySelection: VictorySelection;
  missionBoxes: MissionBoxSelection;
  onToggleModifiers: () => void;
  onToggleMissionBox: (id: MissionBoxId) => void;
  onChange: (key: CounterKey, value: number) => void;
  onOpenPropertyMenu: () => void;
  onOpenDice: () => void;
  onPlayerChange: () => void;
  onBack: () => void;
  onReset: () => void;
  onToggleVictory: (
    titleId: VictoryTitleId,
    choiceId: VictoryChoiceId,
  ) => void;
}

function Diamond({ size = 6, color }: { size?: number; color: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 12 12">
      <Path d="M6 0.8 L11.2 6 L6 11.2 L0.8 6 Z" fill={color} />
    </Svg>
  );
}

function BackArrow({ color }: { color: string }) {
  return (
    <Svg width={13} height={11} viewBox="0 0 16 14">
      <Path
        d="M6.4 1.8 L1.8 7 L6.4 12.2 M2.2 7 H14.4"
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function ChevronDown({ size = 10, color }: { size?: number; color: string }) {
  return (
    <Svg width={size} height={Math.round(size * 0.62)} viewBox="0 0 12 8">
      <Path
        d="M1.3 1.5 L6 6.3 L10.7 1.5"
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function ChevronRight({ color }: { color: string }) {
  return (
    <Svg width={7} height={11} viewBox="0 0 8 14">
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

function ResetIcon({
  size = 12,
  color = colors.gold,
}: {
  size?: number;
  color?: string;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 16 16">
      <Path
        d="M13.2 6.4A5.6 5.6 0 1 0 13.5 9.8"
        fill="none"
        stroke={color}
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      <Path
        d="M13.8 2.7V6.7H9.8"
        fill="none"
        stroke={color}
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function ModifiersIcon({ color = colors.goldBright }: { color?: string }) {
  return (
    <Svg width={18} height={16} viewBox="0 0 20 18">
      <Path
        d="M2 3.5 H18 M2 9 H18 M2 14.5 H18"
        fill="none"
        stroke={color}
        strokeOpacity="0.7"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <Circle cx="6.2" cy="3.5" r="2.3" fill={color} stroke="#2A1A08" strokeWidth="0.9" />
      <Circle cx="13.4" cy="9" r="2.3" fill={color} stroke="#2A1A08" strokeWidth="0.9" />
      <Circle cx="8.4" cy="14.5" r="2.3" fill={color} stroke="#2A1A08" strokeWidth="0.9" />
    </Svg>
  );
}

function DiceIcon({
  size = 16,
  color = DICE_ACCENT.title,
}: {
  size?: number;
  color?: string;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 20 20">
      <Path
        d="M5.4 2.4 H14.6 C16.3 2.4 17.6 3.7 17.6 5.4 V14.6 C17.6 16.3 16.3 17.6 14.6 17.6 H5.4 C3.7 17.6 2.4 16.3 2.4 14.6 V5.4 C2.4 3.7 3.7 2.4 5.4 2.4 Z"
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <Circle cx="6.8" cy="6.8" r="1.25" fill={color} />
      <Circle cx="10" cy="10" r="1.25" fill={color} />
      <Circle cx="13.2" cy="13.2" r="1.25" fill={color} />
    </Svg>
  );
}

function CitiesIcon({ color }: { color: string }) {
  return (
    <Svg width={15} height={15} viewBox="0 0 20 20">
      <Path
        d="M3 18 V8.2 H6 V5.6 H8.4 V8.2 H11.6 V5.6 H14 V8.2 H17 V18 Z"
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <Path
        d="M8.3 18 V14.2 C8.3 13.2 9 12.5 10 12.5 C11 12.5 11.7 13.2 11.7 14.2 V18"
        fill="none"
        stroke={color}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/**
 * Pantalla de contadores: seis barras principales, el contador interior de
 * Simpatía con Ciudades dentro de Misiones exitosas, el contador automático
 * de Puntos de victoria y el panel desplegable de Modificadores.
 */
export function CountersScreen({
  player,
  values,
  size,
  selectedProperty,
  propertyMenuOpen,
  modifiersOpen,
  victorySelection,
  missionBoxes,
  onToggleModifiers,
  onToggleMissionBox,
  onChange,
  onOpenPropertyMenu,
  onOpenDice,
  onPlayerChange,
  onBack,
  onReset,
  onToggleVictory,
}: CountersScreenProps) {
  const [citiesVisible, setCitiesVisible] = useState(false);
  const [victoryVisible, setVictoryVisible] = useState(false);
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const accent = getPlayerConfig(player).accent;
  const compact = size !== 'regular';
  const tiny = size === 'tiny';
  const sympathy = values.simpatia;
  const sympathyMin = SIMPATIA_COUNTER.min;
  const sympathyMax = SIMPATIA_COUNTER.max;
  const nestedArrow = tiny ? 21 : compact ? 23 : 25;

  // Al desplegar Modificadores, bajamos hasta el panel para que los tres
  // contadores queden a la vista aunque el botón esté al final de la página.
  useEffect(() => {
    if (!modifiersOpen) return;
    const timer = setTimeout(() => {
      scrollRef.current?.scrollToEnd({ animated: true });
    }, 90);
    return () => clearTimeout(timer);
  }, [modifiersOpen]);

  const renderMisionesSide = () => {
    const violet = ACCENTS.violet;

    return (
      <View style={styles.missionBoxes} testID="mission-boxes">
        <View style={styles.missionBoxesGrid}>
          {MISSION_BOXES.map((box) => {
            const active = missionBoxes[box.id];

            return (
              <Pressable
                key={box.id}
                onPress={() => onToggleMissionBox(box.id)}
                accessibilityRole="checkbox"
                accessibilityLabel={`${box.label}, cuadro de misión`}
                accessibilityState={{ checked: active }}
                aria-checked={active}
                testID={`mission-box-${box.id}`}
                style={({ pressed }) => [
                  styles.missionBox,
                  compact && styles.missionBoxCompact,
                  tiny && styles.missionBoxTiny,
                  active
                    ? {
                        backgroundColor: violet.pip,
                        borderColor: violet.title,
                        shadowColor: violet.glow,
                      }
                    : {
                        backgroundColor: withAlpha(violet.crestBottom, 0.7),
                        borderColor: withAlpha(violet.edge, 0.5),
                      },
                  active && styles.missionBoxActive,
                  pressed && styles.missionBoxPressed,
                ]}
              >
                <Text
                  style={[
                    styles.missionBoxLabel,
                    compact && styles.missionBoxLabelCompact,
                    tiny && styles.missionBoxLabelTiny,
                    { color: active ? '#1D1029' : '#C9AFDF' },
                  ]}
                  numberOfLines={2}
                  maxFontSizeMultiplier={1.05}
                >
                  {box.label.toUpperCase()}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>
    );
  };

  const renderMisionesExtra = () => (
    <View style={styles.nestedRow}>
      <View style={styles.sympathyBlock}>
        <Text style={styles.nestedLabel}>SIMPATÍA</Text>
        <View style={styles.sympathyControls}>
          <CounterArrowButton
            direction="left"
            accent={SIMPATIA_COUNTER.accent}
            idPrefix="simpatia-left"
            disabled={sympathy <= sympathyMin}
            onPress={() => onChange('simpatia', sympathy - 1)}
            accessibilityLabel="Restar 1 a Simpatía"
            testID="simpatia-dec"
            size={nestedArrow}
          />
          <View
            style={[
              styles.sympathyValueBox,
              {
                height: nestedArrow,
                minWidth: tiny ? 32 : 36,
                borderColor: withAlpha(SIMPATIA_COUNTER.accent.edge, 0.78),
                backgroundColor: withAlpha(
                  SIMPATIA_COUNTER.accent.crestBottom,
                  0.72,
                ),
              },
            ]}
          >
            <Text
              style={[
                styles.sympathyValue,
                { fontSize: tiny ? 12.5 : compact ? 14 : 15.5 },
              ]}
              testID="simpatia-value"
              accessibilityLabel={`Simpatía: ${sympathy}`}
              maxFontSizeMultiplier={1.1}
              numberOfLines={1}
            >
              {sympathy}
            </Text>
          </View>
          <CounterArrowButton
            direction="right"
            accent={SIMPATIA_COUNTER.accent}
            idPrefix="simpatia-right"
            disabled={sympathy >= sympathyMax}
            onPress={() => onChange('simpatia', sympathy + 1)}
            accessibilityLabel="Sumar 1 a Simpatía"
            testID="simpatia-inc"
            size={nestedArrow}
          />
        </View>
      </View>

      <View
        style={[
          styles.nestedDivider,
          { backgroundColor: withAlpha(SIMPATIA_COUNTER.accent.border, 0.48) },
        ]}
      />

      <Pressable
        onPress={() => setCitiesVisible(true)}
        accessibilityRole="button"
        accessibilityLabel="Abrir Ciudades. Reglas de las propiedades especiales"
        testID="cities-menu-button"
        hitSlop={4}
        style={({ pressed }) => [
          styles.citiesButton,
          {
            borderColor: withAlpha(SIMPATIA_COUNTER.accent.edge, 0.55),
            backgroundColor: withAlpha(SIMPATIA_COUNTER.accent.crestBottom, 0.6),
          },
          pressed && styles.pressed,
        ]}
      >
        <CitiesIcon color={SIMPATIA_COUNTER.accent.title} />
        <View style={styles.citiesTextBlock}>
          <Text
            style={styles.citiesLabel}
            numberOfLines={1}
            maxFontSizeMultiplier={1.1}
          >
            CIUDADES
          </Text>
          <Text style={styles.citiesSub} numberOfLines={1}>
            Ver reglas
          </Text>
        </View>
        <ChevronRight color={SIMPATIA_COUNTER.accent.titleSoft} />
      </Pressable>
    </View>
  );

  return (
    <View style={styles.root} testID="counters-screen">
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
          <View
            style={[
              styles.page,
              compact && styles.pageCompact,
              tiny && styles.pageTiny,
            ]}
          >
            <View style={styles.playArea}>
              <View
                style={[
                  styles.topRow,
                  compact && styles.topRowCompact,
                  tiny && styles.topRowTiny,
                ]}
              >
                <Pressable
                  onPress={onBack}
                  accessibilityRole="button"
                  accessibilityLabel="Volver a la sala principal"
                  testID="counters-back"
                  hitSlop={8}
                  style={({ pressed }) => [
                    styles.backButton,
                    tiny && styles.backButtonTiny,
                    pressed && styles.pressed,
                  ]}
                >
                  <BackArrow color={colors.goldBright} />
                  <Text style={styles.backText}>SALA</Text>
                </Pressable>

                <PlayerBar
                  player={player}
                  onChangePlayer={onPlayerChange}
                  size={size}
                />
              </View>

              <View
                style={[
                  styles.header,
                  compact && styles.headerCompact,
                  tiny && styles.headerTiny,
                ]}
              >
                <View style={styles.titleRow}>
                  <Torch idPrefix="torch-left" size={size} />
                  <View
                    style={styles.titleBlock}
                    accessibilityRole="header"
                    accessibilityLabel="Dungeon Deals"
                  >
                    <Text
                      style={[
                        styles.titleTop,
                        compact && styles.titleTopCompact,
                        tiny && styles.titleTopTiny,
                      ]}
                      maxFontSizeMultiplier={1.15}
                      numberOfLines={1}
                    >
                      DUNGEON
                    </Text>
                    <Text
                      style={[
                        styles.titleBottom,
                        compact && styles.titleBottomCompact,
                        tiny && styles.titleBottomTiny,
                      ]}
                      maxFontSizeMultiplier={1.15}
                      numberOfLines={1}
                    >
                      DEALS
                    </Text>
                  </View>
                  <Torch idPrefix="torch-right" size={size} />
                </View>

                <View
                  style={[
                    styles.subtitleRow,
                    compact && styles.subtitleRowCompact,
                    tiny && styles.subtitleRowTiny,
                  ]}
                >
                  <View style={styles.subtitleRule} />
                  <Diamond size={compact ? 5 : 6} color={colors.goldDeep} />
                  <Text
                    style={[
                      styles.subtitle,
                      compact && styles.subtitleCompact,
                      tiny && styles.subtitleTiny,
                    ]}
                    numberOfLines={1}
                    maxFontSizeMultiplier={1.2}
                  >
                    EL CONTADOR DE LA MAZMORRA
                  </Text>
                  <Diamond size={compact ? 5 : 6} color={colors.goldDeep} />
                  <View style={styles.subtitleRule} />
                </View>
              </View>

              <Pressable
                onPress={onOpenDice}
                accessibilityRole="button"
                accessibilityLabel="Abrir Dados: lanzar dados de 4, 6, 10, 12 y 20 caras"
                testID="counters-dice-button"
                style={({ pressed }) => [
                  styles.diceLinkShadow,
                  compact && styles.diceLinkShadowCompact,
                  pressed && styles.modifiersPressed,
                ]}
              >
                <LinearGradient
                  colors={['#243F4A', '#152A33', '#0C171D']}
                  locations={[0, 0.55, 1]}
                  style={[
                    styles.diceLinkButton,
                    compact && styles.diceLinkButtonCompact,
                    tiny && styles.diceLinkButtonTiny,
                    { borderColor: DICE_ACCENT.border },
                  ]}
                >
                  <View style={styles.diceLinkIcon}>
                    <DiceIcon size={tiny ? 14 : 16} color={DICE_ACCENT.title} />
                  </View>
                  <Text
                    style={[
                      styles.diceLinkLabel,
                      tiny && styles.diceLinkLabelTiny,
                    ]}
                    numberOfLines={1}
                    maxFontSizeMultiplier={1.1}
                  >
                    DADOS
                  </Text>
                  <View style={styles.diceLinkRight}>
                    <Text
                      style={styles.diceLinkSub}
                      numberOfLines={1}
                      maxFontSizeMultiplier={1.05}
                    >
                      D4 · D6 · D10 · D12 · D20
                    </Text>
                    <ChevronRight color={DICE_ACCENT.title} />
                  </View>
                </LinearGradient>
              </Pressable>

              <View
                testID="main-counters"
                style={[
                  styles.counters,
                  compact && styles.countersCompact,
                  tiny && styles.countersTiny,
                ]}
              >
                {COUNTERS.map((config) => {
                  const isProperties = config.key === 'propiedades';
                  const isVictory = config.key === 'puntos_victoria';
                  const isMissions = config.key === 'misiones';

                  return (
                    <CounterCard
                      key={config.key}
                      config={config}
                      value={values[config.key]}
                      onChange={(next) => onChange(config.key, next)}
                      size={size}
                      onTitlePress={
                        isProperties
                          ? onOpenPropertyMenu
                          : isVictory
                            ? () => setVictoryVisible(true)
                            : undefined
                      }
                      titleOpen={
                        isProperties
                          ? propertyMenuOpen
                          : isVictory
                            ? victoryVisible
                            : false
                      }
                      titleTestID={
                        isVictory
                          ? 'victory-menu-button'
                          : 'property-menu-button'
                      }
                      titleTextTestID={
                        isVictory ? 'victory-bar-title' : 'property-bar-title'
                      }
                      titleAccessibilityLabel={
                        isProperties
                          ? selectedProperty
                            ? `Abrir lista de propiedades. Seleccionada: ${selectedProperty.name}`
                            : 'Abrir lista de propiedades'
                          : isVictory
                            ? 'Abrir títulos de puntos de victoria'
                            : undefined
                      }
                      automated={isVictory}
                      sideContent={isMissions ? renderMisionesSide() : undefined}
                    >
                      {isMissions ? renderMisionesExtra() : null}
                    </CounterCard>
                  );
                })}
              </View>

              <Pressable
                onPress={onToggleModifiers}
                accessibilityRole="button"
                accessibilityLabel={
                  modifiersOpen
                    ? 'Ocultar modificadores'
                    : 'Mostrar modificadores'
                }
                accessibilityState={{ expanded: modifiersOpen }}
                aria-expanded={modifiersOpen}
                testID="modifiers-toggle"
                style={({ pressed }) => [
                  styles.modifiersShadow,
                  pressed && styles.modifiersPressed,
                ]}
              >
                <LinearGradient
                  colors={['#222D24', '#141C16', '#0D120F']}
                  locations={[0, 0.55, 1]}
                  style={styles.modifiersButton}
                >
                  <View style={styles.modifiersSide}>
                    <ModifiersIcon />
                  </View>
                  <Text
                    style={[
                      styles.modifiersLabel,
                      tiny && styles.modifiersLabelTiny,
                    ]}
                    numberOfLines={1}
                    maxFontSizeMultiplier={1.1}
                  >
                    MODIFICADORES
                  </Text>
                  <View style={[styles.modifiersSide, styles.modifiersSideRight]}>
                    <View
                      style={[
                        styles.modifiersChevron,
                        modifiersOpen && styles.modifiersChevronOpen,
                      ]}
                    >
                      <ChevronDown size={11} color={colors.gold} />
                    </View>
                  </View>
                </LinearGradient>
              </Pressable>

              {modifiersOpen ? (
                <View
                  testID="modifiers-panel"
                  style={[
                    styles.modifiersPanel,
                    compact && styles.modifiersPanelCompact,
                    tiny && styles.modifiersPanelTiny,
                  ]}
                >
                  <View style={styles.modifiersPanelHeader}>
                    <View style={styles.modifiersPanelRule} />
                    <Text style={styles.modifiersPanelTitle}>
                      ATACAR · DEFENDER · MOVERSE
                    </Text>
                    <View style={styles.modifiersPanelRule} />
                  </View>

                  <View
                    testID="stat-counters"
                    style={[
                      styles.stats,
                      compact && styles.statsCompact,
                      tiny && styles.statsTiny,
                    ]}
                  >
                    {STAT_COUNTERS.map((config) => (
                      <StatCounterCard
                        key={config.key}
                        config={config}
                        value={values[config.key]}
                        onChange={(next) => onChange(config.key, next)}
                        size={size}
                      />
                    ))}
                  </View>

                  <Text style={styles.modifiersNote}>
                    Ataque, Defensa y Movimiento van de −8 a +8.
                  </Text>
                </View>
              ) : null}
            </View>

            <View
              style={[
                styles.footer,
                compact && styles.footerCompact,
                tiny && styles.footerTiny,
              ]}
            >
              <View style={styles.footerStatus}>
                <View style={styles.savedDot} />
                <Text
                  style={[
                    styles.footerText,
                    compact && styles.footerTextCompact,
                    tiny && styles.footerTextTiny,
                  ]}
                  numberOfLines={1}
                >
                  GUARDADO EN TU DISPOSITIVO
                </Text>
              </View>
              <View style={styles.footerDivider} />
              <Pressable
                onPress={onReset}
                accessibilityRole="button"
                accessibilityLabel="Reiniciar todos los contadores a 0"
                testID="open-reset"
                hitSlop={10}
                style={({ pressed }) => [
                  styles.resetButton,
                  tiny && styles.resetButtonTiny,
                  pressed && styles.resetPressed,
                ]}
              >
                <ResetIcon size={tiny ? 11 : 12} />
                <Text
                  style={[
                    styles.resetText,
                    compact && styles.footerTextCompact,
                    tiny && styles.footerTextTiny,
                  ]}
                >
                  REINICIAR
                </Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>

      <CitiesDialog
        visible={citiesVisible}
        sympathy={sympathy}
        onClose={() => setCitiesVisible(false)}
      />

      <VictoryMenu
        visible={victoryVisible}
        selection={victorySelection}
        onToggle={onToggleVictory}
        onClose={() => setVictoryVisible(false)}
      />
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
    paddingTop: 4,
    paddingBottom: 3,
    justifyContent: 'space-between',
  },
  pageCompact: {
    paddingHorizontal: 16,
    paddingTop: 3,
    paddingBottom: 2,
  },
  pageTiny: {
    paddingHorizontal: 14,
    paddingTop: 2,
    paddingBottom: 2,
  },
  playArea: {
    width: '100%',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 34,
  },
  topRowCompact: {
    minHeight: 32,
  },
  topRowTiny: {
    minHeight: 30,
  },
  backButton: {
    height: 32,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 11,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(231, 191, 106, 0.36)',
    backgroundColor: 'rgba(8, 11, 9, 0.55)',
  },
  backButtonTiny: {
    height: 29,
    paddingHorizontal: 9,
  },
  backText: {
    fontFamily: fonts.label,
    fontSize: 9.2,
    letterSpacing: 1.5,
    color: colors.goldBright,
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.97 }],
  },
  header: {
    alignItems: 'center',
    marginTop: 2,
  },
  headerCompact: {
    marginTop: 1,
  },
  headerTiny: {
    marginTop: 1,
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
  titleTop: {
    fontFamily: fonts.display,
    fontSize: 43,
    lineHeight: 44,
    letterSpacing: 1.1,
    color: '#F3E6C9',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.9)',
    textShadowOffset: { width: 0, height: 2.5 },
    textShadowRadius: 2,
    marginBottom: -6,
  },
  titleTopCompact: {
    fontSize: 37,
    lineHeight: 38,
    letterSpacing: 1,
    marginBottom: -5,
  },
  titleTopTiny: {
    fontSize: 32,
    lineHeight: 33,
    letterSpacing: 0.8,
    marginBottom: -4,
  },
  titleBottom: {
    fontFamily: fonts.display,
    fontSize: 52,
    lineHeight: 51,
    letterSpacing: 1.8,
    color: '#EDBF66',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.9)',
    textShadowOffset: { width: 0, height: 2.5 },
    textShadowRadius: 2,
    paddingHorizontal: 4,
  },
  titleBottomCompact: {
    fontSize: 45,
    lineHeight: 44,
    letterSpacing: 1.5,
  },
  titleBottomTiny: {
    fontSize: 39,
    lineHeight: 38,
    letterSpacing: 1.3,
    paddingHorizontal: 2,
  },
  subtitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginTop: 4,
    paddingHorizontal: 2,
    alignSelf: 'stretch',
  },
  subtitleRowCompact: {
    gap: 5,
    marginTop: 3,
  },
  subtitleRowTiny: {
    gap: 4,
    marginTop: 2,
  },
  subtitleRule: {
    flex: 1,
    height: 1,
    maxWidth: 58,
    backgroundColor: 'rgba(176, 143, 86, 0.42)',
  },
  subtitle: {
    fontFamily: fonts.labelSoft,
    fontSize: 9,
    letterSpacing: 1.9,
    color: '#BFA97E',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.7)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
  subtitleCompact: {
    fontSize: 8,
    letterSpacing: 1.4,
  },
  subtitleTiny: {
    fontSize: 7.2,
    letterSpacing: 1.1,
  },
  diceLinkShadow: {
    width: '100%',
    borderRadius: 12,
    backgroundColor: '#071014',
    marginTop: 6,
    shadowColor: '#000000',
    shadowOpacity: 0.36,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  diceLinkShadowCompact: {
    borderRadius: 11,
    marginTop: 5,
  },
  diceLinkButton: {
    height: 38,
    borderRadius: 12,
    borderWidth: 1.2,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 11,
  },
  diceLinkButtonCompact: {
    height: 35,
    borderRadius: 11,
    gap: 7,
    paddingHorizontal: 10,
  },
  diceLinkButtonTiny: {
    height: 33,
    borderRadius: 10,
    gap: 6,
    paddingHorizontal: 9,
  },
  diceLinkIcon: {
    width: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  diceLinkLabel: {
    fontFamily: fonts.label,
    fontSize: 10.2,
    letterSpacing: 1.8,
    color: DICE_ACCENT.title,
    textShadowColor: 'rgba(0, 0, 0, 0.7)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
  diceLinkLabelTiny: {
    fontSize: 9.4,
    letterSpacing: 1.5,
  },
  diceLinkRight: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: 7,
  },
  diceLinkSub: {
    flexShrink: 1,
    fontFamily: fonts.body,
    fontSize: 8.1,
    letterSpacing: 0.3,
    color: '#A9CBD6',
  },
  counters: {
    width: '100%',
    gap: 9,
    marginTop: 7,
    marginBottom: 7,
  },
  countersCompact: {
    gap: 7,
    marginTop: 5,
    marginBottom: 5,
  },
  countersTiny: {
    gap: 6,
    marginTop: 4,
    marginBottom: 4,
  },
  missionBoxes: {
    flex: 1,
    minWidth: 0,
    justifyContent: 'center',
  },
  missionBoxesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 5,
  },
  missionBox: {
    width: '48.4%',
    height: 40,
    borderRadius: 9,
    borderWidth: 1.1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  missionBoxCompact: {
    height: 36,
    borderRadius: 8,
  },
  missionBoxTiny: {
    height: 33,
    borderRadius: 7,
  },
  missionBoxActive: {
    shadowOpacity: 0.55,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 0 },
    elevation: 4,
  },
  missionBoxPressed: {
    opacity: 0.82,
    transform: [{ scale: 0.96 }],
  },
  missionBoxLabel: {
    fontFamily: fonts.label,
    fontSize: 8.1,
    lineHeight: 10.5,
    letterSpacing: 0.45,
    textAlign: 'center',
    includeFontPadding: false,
  },
  missionBoxLabelCompact: {
    fontSize: 7.7,
    letterSpacing: 0.35,
  },
  missionBoxLabelTiny: {
    fontSize: 7.1,
    letterSpacing: 0.25,
  },
  nestedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sympathyBlock: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 3,
  },
  nestedLabel: {
    fontFamily: fonts.label,
    fontSize: 7.6,
    letterSpacing: 1.4,
    color: '#D6C0EA',
  },
  sympathyControls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  sympathyValueBox: {
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3,
  },
  sympathyValue: {
    fontFamily: fonts.number,
    color: '#F1E4FA',
    includeFontPadding: false,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
  nestedDivider: {
    width: 1,
    height: 28,
    marginHorizontal: 1,
  },
  citiesButton: {
    flex: 1,
    minHeight: 34,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  citiesTextBlock: {
    flex: 1,
    minWidth: 0,
  },
  citiesLabel: {
    fontFamily: fonts.label,
    fontSize: 9.6,
    letterSpacing: 1.2,
    color: '#EBD9F7',
    lineHeight: 12,
  },
  citiesSub: {
    fontFamily: fonts.body,
    fontSize: 8.2,
    lineHeight: 10.5,
    color: '#C4A3DC',
  },
  modifiersShadow: {
    width: '100%',
    borderRadius: 14,
    backgroundColor: '#0C110E',
    shadowColor: '#000000',
    shadowOpacity: 0.4,
    shadowRadius: 7,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  modifiersPressed: {
    opacity: 0.88,
    transform: [{ scale: 0.99 }],
  },
  modifiersButton: {
    height: 42,
    borderRadius: 14,
    borderWidth: 1.2,
    borderColor: '#765C33',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 13,
  },
  modifiersSide: {
    width: 22,
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  modifiersSideRight: {
    alignItems: 'flex-end',
  },
  modifiersLabel: {
    flex: 1,
    fontFamily: fonts.label,
    fontSize: 11.4,
    letterSpacing: 2,
    color: colors.goldBright,
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.7)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
  modifiersLabelTiny: {
    fontSize: 10.4,
    letterSpacing: 1.6,
  },
  modifiersChevron: {
    marginTop: 1,
  },
  modifiersChevronOpen: {
    transform: [{ rotate: '180deg' }],
  },
  modifiersPanel: {
    marginTop: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(128, 100, 55, 0.6)',
    backgroundColor: 'rgba(9, 13, 10, 0.66)',
    paddingHorizontal: 8,
    paddingTop: 8,
    paddingBottom: 8,
  },
  modifiersPanelCompact: {
    marginTop: 7,
    paddingHorizontal: 7,
    paddingTop: 7,
    paddingBottom: 7,
  },
  modifiersPanelTiny: {
    marginTop: 6,
    paddingHorizontal: 6,
    paddingTop: 6,
    paddingBottom: 6,
  },
  modifiersPanelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
    marginBottom: 7,
  },
  modifiersPanelRule: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(167, 123, 61, 0.32)',
  },
  modifiersPanelTitle: {
    fontFamily: fonts.labelSoft,
    fontSize: 7.8,
    letterSpacing: 1.7,
    color: '#C9B58B',
  },
  stats: {
    width: '100%',
    flexDirection: 'row',
    gap: 8,
  },
  statsCompact: {
    gap: 6,
  },
  statsTiny: {
    gap: 5,
  },
  modifiersNote: {
    fontFamily: fonts.body,
    fontSize: 8.6,
    lineHeight: 12,
    letterSpacing: 0.5,
    color: '#A99C84',
    textAlign: 'center',
    marginTop: 7,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 11,
    paddingTop: 2,
    paddingBottom: 1,
    minHeight: 22,
  },
  footerCompact: {
    gap: 9,
    paddingTop: 2,
    paddingBottom: 0,
    minHeight: 20,
  },
  footerTiny: {
    gap: 8,
    paddingTop: 2,
    paddingBottom: 0,
    minHeight: 18,
  },
  footerStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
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
    fontSize: 8.5,
    letterSpacing: 1.35,
    color: '#9C927D',
    textTransform: 'uppercase',
  },
  footerTextCompact: {
    fontSize: 8,
    letterSpacing: 1.05,
  },
  footerTextTiny: {
    fontSize: 7.2,
    letterSpacing: 0.85,
  },
  footerDivider: {
    width: 1,
    height: 11,
    backgroundColor: 'rgba(152, 130, 90, 0.45)',
  },
  resetButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 4,
  },
  resetButtonTiny: {
    gap: 4,
    paddingVertical: 3,
  },
  resetPressed: {
    opacity: 0.65,
    transform: [{ scale: 0.97 }],
  },
  resetText: {
    fontFamily: fonts.label,
    fontSize: 8.5,
    letterSpacing: 1.35,
    color: colors.gold,
  },
});
