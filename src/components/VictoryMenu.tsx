import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

import { ACCENTS } from '../accents';
import { fonts, withAlpha } from '../theme';
import {
  getTitlePoints,
  getVictoryOption,
  getVictoryPoints,
  VICTORY_LIMIT,
  VICTORY_TITLES,
  type VictoryChoiceId,
  type VictorySelection,
  type VictoryTitle,
} from '../victory';

interface VictoryMenuProps {
  visible: boolean;
  selection: VictorySelection;
  onToggle: (titleId: VictoryTitle['id'], choiceId: VictoryChoiceId) => void;
  onClose: () => void;
}

const VICTORY_ACCENT = ACCENTS.tide;

function CloseIcon() {
  return (
    <Svg width={13} height={13} viewBox="0 0 16 16">
      <Path
        d="M3.2 3.2 L12.8 12.8 M12.8 3.2 L3.2 12.8"
        fill="none"
        stroke="#E9D7AE"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </Svg>
  );
}

function Diamond({ color, size = 6 }: { color: string; size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 12 12">
      <Path d="M6 0.8 L11.2 6 L6 11.2 L0.8 6 Z" fill={color} />
    </Svg>
  );
}

/** Señal de título iluminado: rombo encendido dentro de un aro. */
function ToggleMark({ active }: { active: boolean }) {
  return (
    <View
      style={[
        styles.toggle,
        {
          borderColor: active
            ? VICTORY_ACCENT.title
            : withAlpha(VICTORY_ACCENT.edge, 0.55),
          backgroundColor: active
            ? withAlpha(VICTORY_ACCENT.crestBottom, 0.9)
            : 'rgba(255, 255, 255, 0.03)',
        },
        active && styles.toggleActive,
      ]}
    >
      <View
        style={[
          styles.toggleDiamond,
          active
            ? {
                backgroundColor: VICTORY_ACCENT.pipBright,
                borderColor: VICTORY_ACCENT.title,
              }
            : {
                backgroundColor: 'transparent',
                borderColor: withAlpha(VICTORY_ACCENT.edge, 0.7),
              },
        ]}
      />
    </View>
  );
}

function accessibilityDescription(
  title: VictoryTitle,
  choiceId: VictoryChoiceId,
  active: boolean,
  disabled: boolean,
): string {
  const option = getVictoryOption(title.id, choiceId);
  if (!option) return title.name;
  const status = active
    ? 'Iluminado. Toca para desmarcar'
    : disabled
      ? 'No disponible: superaría los 5 puntos de victoria'
      : 'Toca para iluminar y sumar';
  return `${title.name}. ${title.description} ${option.points} puntos de victoria. ${status}.`;
}

/**
 * Desplegable de «Puntos de victoria»: los títulos se iluminan o se apagan al
 * tocarlos y su sumatoria alimenta el contador principal (máximo 5 PV).
 */
export function VictoryMenu({
  visible,
  selection,
  onToggle,
  onClose,
}: VictoryMenuProps) {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const horizontalPadding = width < 360 ? 12 : 18;
  const panelMaxHeight = Math.max(
    300,
    height - insets.top - insets.bottom - 28,
  );
  const total = getVictoryPoints(selection);
  const accent = VICTORY_ACCENT;
  const compact = width < 360 || height < 680;

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onClose}
    >
      <View
        style={[
          styles.overlay,
          {
            paddingHorizontal: horizontalPadding,
            paddingTop: Math.max(14, insets.top + 6),
            paddingBottom: Math.max(14, insets.bottom + 6),
          },
        ]}
      >
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={onClose}
          accessibilityRole="button"
          accessibilityLabel="Cerrar títulos de victoria"
        />

        <View
          style={[styles.panel, { maxHeight: panelMaxHeight }]}
          accessibilityViewIsModal
          testID="victory-menu"
        >
          <LinearGradient
            colors={['#1C2528', '#111719', '#0A0E0F']}
            locations={[0, 0.55, 1]}
            style={StyleSheet.absoluteFill}
          />
          <View pointerEvents="none" style={styles.cornerTopLeft} />
          <View pointerEvents="none" style={styles.cornerBottomRight} />

          <View style={styles.header}>
            <View style={styles.topBar}>
              <View style={styles.closeSpacer} />
              <View style={styles.eyebrowRow}>
                <Diamond color={accent.titleSoft} />
                <Text style={styles.eyebrow}>PUNTOS DE VICTORIA</Text>
                <Diamond color={accent.titleSoft} />
              </View>
              <Pressable
                onPress={onClose}
                accessibilityRole="button"
                accessibilityLabel="Cerrar títulos de victoria"
                testID="victory-menu-close"
                hitSlop={10}
                style={({ pressed }) => [
                  styles.closeButton,
                  pressed && styles.pressed,
                ]}
              >
                <CloseIcon />
              </Pressable>
            </View>

            <Text style={styles.title} maxFontSizeMultiplier={1.1}>
              Títulos de victoria
            </Text>

            <View
              style={[
                styles.summary,
                {
                  borderColor: withAlpha(accent.edge, 0.55),
                  backgroundColor: withAlpha(accent.crestTop, 0.52),
                },
              ]}
            >
              <View style={styles.summaryTop}>
                <View style={styles.summaryTextBlock}>
                  <Text style={styles.summaryKicker}>
                    {total >= VICTORY_LIMIT
                      ? 'SUMATORIA · ¡VICTORIA!'
                      : 'SUMATORIA DE TÍTULOS ILUMINADOS'}
                  </Text>
                  <Text style={styles.summaryRule}>
                    El juego gana sumando {VICTORY_LIMIT} puntos de victoria.
                  </Text>
                </View>
                <View style={styles.summaryScore}>
                  <Text
                    style={styles.summaryNumber}
                    testID="victory-menu-total"
                    accessibilityLabel={`${total} de ${VICTORY_LIMIT} puntos de victoria`}
                    maxFontSizeMultiplier={1.1}
                  >
                    {total}
                  </Text>
                  <Text style={styles.summaryMax}>/ {VICTORY_LIMIT} PV</Text>
                </View>
              </View>

              <View
                style={styles.summaryPips}
                pointerEvents="none"
                accessible={false}
                importantForAccessibility="no-hide-descendants"
              >
                {Array.from({ length: VICTORY_LIMIT }, (_, index) => {
                  const lit = index < total;
                  const current = index === total - 1;
                  return (
                    <View
                      key={index}
                      style={[
                        styles.summaryPip,
                        lit
                          ? {
                              backgroundColor: current
                                ? accent.pipBright
                                : accent.pip,
                              opacity: current ? 1 : 0.82,
                            }
                          : styles.summaryPipIdle,
                      ]}
                    />
                  );
                })}
              </View>
            </View>

            <Text style={styles.help}>
              Toca un título para iluminarlo y sumar sus PV; vuelve a tocarlo
              para desmarcarlo. Si un título supera los 5 PV, queda bloqueado.
              Cada jugador puede obtener cada título 1 vez por partida (no se
              pueden repetir los títulos).
            </Text>

            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Diamond color={accent.titleSoft} size={5} />
              <View style={styles.dividerLine} />
            </View>
          </View>

          <ScrollView
            style={styles.list}
            contentContainerStyle={[
              styles.listContent,
              compact && styles.listContentCompact,
            ]}
            showsVerticalScrollIndicator={false}
            bounces={false}
            overScrollMode="never"
          >
            {VICTORY_TITLES.map((title) => {
              const current = selection[title.id];
              const active = current !== undefined;
              const currentPoints = getTitlePoints(selection, title.id);
              const remainingWithoutCurrent = total - currentPoints;

              // Héroe Legendario tiene dos formas de puntuar: en solitario o
              // en conjunto. Se elige una y se puede cambiar o apagar.
              if (title.options.length > 1) {
                const wrapperDisabled =
                  !active &&
                  title.options.every(
                    (option) =>
                      remainingWithoutCurrent + option.points > VICTORY_LIMIT,
                  );

                return (
                  <View
                    key={title.id}
                    testID={`victory-title-${title.id}`}
                    style={[
                      styles.titleCard,
                      active && {
                        backgroundColor: withAlpha(accent.crestTop, 0.92),
                        borderColor: accent.edge,
                      },
                      active && styles.titleCardActive,
                      wrapperDisabled && styles.disabledCard,
                    ]}
                  >
                    <View style={styles.titleTop}>
                      <ToggleMark active={active} />
                      <View style={styles.titleTextBlock}>
                        <Text
                          style={[
                            styles.titleName,
                            { color: active ? accent.title : '#F0E4CC' },
                          ]}
                          numberOfLines={2}
                          maxFontSizeMultiplier={1.12}
                        >
                          {title.name}
                        </Text>
                        <Text style={styles.titleDescription}>
                          {title.description}
                        </Text>
                      </View>
                    </View>

                    <View style={styles.variants}>
                      {title.options.map((option) => {
                        const selected = current === option.id;
                        const disabledVariant =
                          !selected &&
                          remainingWithoutCurrent + option.points >
                            VICTORY_LIMIT;

                        return (
                          <Pressable
                            key={option.id}
                            onPress={() => onToggle(title.id, option.id)}
                            disabled={disabledVariant}
                            accessibilityRole="button"
                            accessibilityLabel={accessibilityDescription(
                              title,
                              option.id,
                              selected,
                              disabledVariant,
                            )}
                            accessibilityState={{
                              selected,
                              disabled: disabledVariant,
                            }}
                            aria-selected={selected}
                            aria-disabled={disabledVariant}
                            testID={`victory-title-${title.id}-${option.id}`}
                            style={({ pressed }) => [
                              styles.variant,
                              selected
                                ? {
                                    backgroundColor: accent.pip,
                                    borderColor: accent.title,
                                  }
                                : {
                                    backgroundColor: withAlpha(
                                      accent.crestBottom,
                                      0.55,
                                    ),
                                    borderColor: withAlpha(accent.edge, 0.5),
                                  },
                              disabledVariant && styles.variantDisabled,
                              pressed && styles.pressed,
                            ]}
                          >
                            <Text
                              style={[
                                styles.variantPoints,
                                {
                                  color: selected ? '#132026' : accent.title,
                                },
                              ]}
                              maxFontSizeMultiplier={1.1}
                            >
                              {option.pointsLabel}
                            </Text>
                            <Text
                              style={[
                                styles.variantDetail,
                                {
                                  color: selected
                                    ? '#1D3038'
                                    : accent.titleSoft,
                                },
                              ]}
                              numberOfLines={1}
                              maxFontSizeMultiplier={1.1}
                            >
                              {option.detail}
                            </Text>
                          </Pressable>
                        );
                      })}
                    </View>
                  </View>
                );
              }

              const option = title.options[0];
              const disabled = !active && total + option.points > VICTORY_LIMIT;

              return (
                <Pressable
                  key={title.id}
                  onPress={() => onToggle(title.id, option.id)}
                  disabled={disabled}
                  accessibilityRole="button"
                  accessibilityLabel={accessibilityDescription(
                    title,
                    option.id,
                    active,
                    disabled,
                  )}
                  accessibilityState={{ selected: active, disabled }}
                  aria-selected={active}
                  aria-disabled={disabled}
                  testID={`victory-title-${title.id}`}
                  style={({ pressed }) => [
                    styles.titleCard,
                    styles.titleCardPressable,
                    active && {
                      backgroundColor: withAlpha(accent.crestTop, 0.92),
                      borderColor: accent.edge,
                    },
                    active && styles.titleCardActive,
                    disabled && styles.disabledCard,
                    pressed && styles.pressed,
                  ]}
                >
                  <View style={styles.titleTop}>
                    <ToggleMark active={active} />
                    <View style={styles.titleTextBlock}>
                      <Text
                        style={[
                          styles.titleName,
                          { color: active ? accent.title : '#F0E4CC' },
                        ]}
                        numberOfLines={2}
                        maxFontSizeMultiplier={1.12}
                      >
                        {title.name}
                      </Text>
                      <Text style={styles.titleDescription}>
                        {title.description}
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.pointsChip,
                        active
                          ? {
                              backgroundColor: accent.pip,
                              borderColor: accent.title,
                            }
                          : {
                              backgroundColor: withAlpha(
                                accent.crestBottom,
                                0.6,
                              ),
                              borderColor: withAlpha(accent.edge, 0.55),
                            },
                      ]}
                    >
                      <Text
                        style={[
                          styles.pointsChipText,
                          { color: active ? '#132026' : accent.title },
                        ]}
                        maxFontSizeMultiplier={1.1}
                        numberOfLines={1}
                      >
                        {option.pointsLabel}
                      </Text>
                    </View>
                  </View>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(3, 5, 4, 0.84)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  panel: {
    width: '100%',
    maxWidth: 430,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: '#426E7C',
    overflow: 'hidden',
    backgroundColor: '#0A0E0F',
    shadowColor: '#000000',
    shadowOpacity: 0.7,
    shadowRadius: 26,
    shadowOffset: { width: 0, height: 14 },
    elevation: 24,
  },
  cornerTopLeft: {
    position: 'absolute',
    top: 8,
    left: 8,
    width: 16,
    height: 16,
    borderTopWidth: 1.5,
    borderLeftWidth: 1.5,
    borderColor: 'rgba(147, 196, 211, 0.5)',
    borderTopLeftRadius: 6,
    zIndex: 2,
  },
  cornerBottomRight: {
    position: 'absolute',
    right: 8,
    bottom: 8,
    width: 16,
    height: 16,
    borderBottomWidth: 1.5,
    borderRightWidth: 1.5,
    borderColor: 'rgba(147, 196, 211, 0.5)',
    borderBottomRightRadius: 6,
    zIndex: 2,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 32,
  },
  closeSpacer: {
    width: 32,
    height: 32,
  },
  eyebrowRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  eyebrow: {
    fontFamily: fonts.label,
    fontSize: 8.8,
    letterSpacing: 2.2,
    color: '#C9E6EF',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#4A6570',
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
  },
  pressed: {
    opacity: 0.78,
    transform: [{ scale: 0.98 }],
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 28,
    lineHeight: 31,
    color: '#E1F1F5',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 2,
    marginTop: 2,
    marginBottom: 8,
  },
  summary: {
    borderWidth: 1,
    borderRadius: 15,
    paddingHorizontal: 12,
    paddingTop: 9,
    paddingBottom: 10,
  },
  summaryTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  summaryTextBlock: {
    flex: 1,
    minWidth: 0,
  },
  summaryKicker: {
    fontFamily: fonts.label,
    fontSize: 7.7,
    letterSpacing: 1.5,
    color: '#CFEAF2',
  },
  summaryRule: {
    fontFamily: fonts.body,
    fontSize: 11.2,
    lineHeight: 16,
    color: '#E1D8C6',
    marginTop: 2,
  },
  summaryScore: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    minWidth: 66,
  },
  summaryNumber: {
    fontFamily: fonts.number,
    fontSize: 31,
    lineHeight: 34,
    color: '#F2D489',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 2,
    includeFontPadding: false,
  },
  summaryMax: {
    fontFamily: fonts.label,
    fontSize: 8,
    letterSpacing: 1.2,
    color: '#9ACBDD',
    marginTop: -2,
  },
  summaryPips: {
    flexDirection: 'row',
    gap: 4,
    marginTop: 8,
  },
  summaryPip: {
    flex: 1,
    height: 5,
    borderRadius: 3,
  },
  summaryPipIdle: {
    backgroundColor: 'rgba(230, 242, 246, 0.14)',
  },
  help: {
    fontFamily: fonts.body,
    fontSize: 9.9,
    lineHeight: 14.5,
    color: '#A9A99F',
    marginTop: 8,
    textAlign: 'center',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 9,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(95, 174, 201, 0.3)',
  },
  list: {
    flexShrink: 1,
  },
  listContent: {
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 14,
  },
  listContentCompact: {
    paddingHorizontal: 10,
    paddingTop: 8,
    paddingBottom: 12,
  },
  titleCard: {
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.075)',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderRadius: 14,
    paddingHorizontal: 11,
    paddingVertical: 9,
    marginBottom: 7,
  },
  titleCardPressable: {
    minHeight: 58,
    justifyContent: 'center',
  },
  titleCardActive: {
    shadowColor: '#6CC0DD',
    shadowOpacity: 0.28,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 4,
  },
  disabledCard: {
    opacity: 0.42,
  },
  titleTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  toggle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toggleActive: {
    borderWidth: 1.6,
    shadowColor: '#6CC0DD',
    shadowOpacity: 0.75,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 0 },
  },
  toggleDiamond: {
    width: 9,
    height: 9,
    borderWidth: 1.2,
    transform: [{ rotate: '45deg' }],
  },
  titleTextBlock: {
    flex: 1,
    minWidth: 0,
  },
  titleName: {
    fontFamily: fonts.label,
    fontSize: 13.2,
    lineHeight: 17,
    letterSpacing: 0.5,
  },
  titleDescription: {
    fontFamily: fonts.body,
    fontSize: 11.1,
    lineHeight: 16,
    color: '#C9C0AE',
    marginTop: 1,
  },
  pointsChip: {
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 9,
    paddingVertical: 4,
    minWidth: 50,
    alignItems: 'center',
  },
  pointsChipText: {
    fontFamily: fonts.label,
    fontSize: 9.7,
    letterSpacing: 0.7,
  },
  variants: {
    flexDirection: 'row',
    gap: 7,
    marginTop: 9,
    marginLeft: 34,
  },
  variant: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 11,
    paddingHorizontal: 8,
    paddingVertical: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  variantDisabled: {
    opacity: 0.4,
  },
  variantPoints: {
    fontFamily: fonts.label,
    fontSize: 10.5,
    letterSpacing: 0.7,
  },
  variantDetail: {
    fontFamily: fonts.body,
    fontSize: 8.6,
    lineHeight: 11.5,
    letterSpacing: 0.2,
    textAlign: 'center',
    marginTop: 1,
  },
});
