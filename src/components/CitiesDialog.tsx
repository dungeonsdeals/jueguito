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

interface CitiesDialogProps {
  visible: boolean;
  /** Simpatía actual, para resumir qué permite hacer con la ciudad. */
  sympathy: number;
  onClose: () => void;
}

const ACCENT = ACCENTS.violet;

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

/** Torre almenada que representa a las ciudades especiales. */
function CityGlyph({ color }: { color: string }) {
  return (
    <Svg width={30} height={30} viewBox="0 0 32 32">
      <Path
        d="M5 28 V11 H9 V7 H13 V11 H19 V7 H23 V11 H27 V28 Z"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <Path
        d="M13 28 V21 C13 19.4 14.3 18.2 16 18.2 C17.7 18.2 19 19.4 19 21 V28"
        fill="none"
        stroke={color}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <Path d="M2 28 H30" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
      <Path
        d="M16 3.2 V6.6 M14.4 4.8 H17.6"
        stroke={ACCENT.titleSoft}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </Svg>
  );
}

function cityStatus(sympathy: number): string {
  if (sympathy >= 4) return 'La ciudad es otorgada sin pago.';
  if (sympathy >= 2) return 'Puedes comprar la ciudad.';
  return 'Todavía no puedes adquirir la ciudad.';
}

/**
 * Desplegable «Ciudades» dentro de Misiones exitosas. Explica las reglas de
 * las ciudades y resume lo que permite la Simpatía actual.
 */
export function CitiesDialog({
  visible,
  sympathy,
  onClose,
}: CitiesDialogProps) {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const horizontalPadding = width < 360 ? 12 : 18;
  const panelMaxHeight = Math.max(
    280,
    height - insets.top - insets.bottom - 28,
  );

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
          accessibilityLabel="Cerrar reglas de ciudades"
        />

        <View
          style={[styles.panel, { maxHeight: panelMaxHeight }]}
          accessibilityViewIsModal
          testID="cities-dialog"
        >
          <LinearGradient
            colors={['#211A2C', '#14101C', '#0B090E']}
            locations={[0, 0.55, 1]}
            style={StyleSheet.absoluteFill}
          />
          <View pointerEvents="none" style={styles.cornerTopLeft} />
          <View pointerEvents="none" style={styles.cornerBottomRight} />

          <View style={styles.header}>
            <View style={styles.topBar}>
              <View style={styles.closeSpacer} />
              <View style={styles.eyebrowRow}>
                <Diamond color={ACCENT.titleSoft} />
                <Text style={styles.eyebrow}>MISIONES EXITOSAS</Text>
                <Diamond color={ACCENT.titleSoft} />
              </View>
              <Pressable
                onPress={onClose}
                accessibilityRole="button"
                accessibilityLabel="Cerrar reglas de ciudades"
                testID="cities-close"
                hitSlop={10}
                style={({ pressed }) => [
                  styles.closeButton,
                  pressed && styles.pressed,
                ]}
              >
                <CloseIcon />
              </Pressable>
            </View>

            <View style={styles.hero}>
              <View style={styles.cityBadge}>
                <CityGlyph color={ACCENT.title} />
              </View>
              <Text style={styles.title} maxFontSizeMultiplier={1.1}>
                Ciudades
              </Text>
              <Text style={styles.subtitle}>PROPIEDADES ESPECIALES</Text>
            </View>

            <View style={styles.divider}>
              <View style={styles.dividerLine} />
              <Diamond color={ACCENT.titleSoft} size={5} />
              <View style={styles.dividerLine} />
            </View>
          </View>

          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            bounces={false}
            overScrollMode="never"
          >
            <View
              style={[
                styles.ruleCard,
                {
                  borderColor: withAlpha(ACCENT.edge, 0.32),
                  backgroundColor: withAlpha(ACCENT.crestBottom, 0.42),
                },
              ]}
            >
              <View style={styles.ruleNumber}>
                <Text style={styles.ruleNumberText}>1</Text>
              </View>
              <Text style={styles.ruleText} testID="city-rule-1">
                Son propiedades especiales, que inicialmente no puedes
                adquirir: primero debes ganar simpatía en la ciudad.
              </Text>
            </View>

            <View
              style={[
                styles.ruleCard,
                {
                  borderColor: withAlpha(ACCENT.edge, 0.32),
                  backgroundColor: withAlpha(ACCENT.crestBottom, 0.42),
                },
              ]}
            >
              <View style={styles.ruleNumber}>
                <Text style={styles.ruleNumberText}>2</Text>
              </View>
              <Text style={styles.ruleText} testID="city-rule-2">
                Dependiendo de la dificultad de la misión, ganarás más o menos
                simpatía.
              </Text>
            </View>

            <View
              style={[
                styles.ruleCard,
                styles.thresholdCard,
                {
                  borderColor: withAlpha(ACCENT.edge, 0.52),
                  backgroundColor: withAlpha(ACCENT.bannerTop, 0.72),
                },
              ]}
            >
              <View
                style={[
                  styles.thresholdBadge,
                  {
                    backgroundColor: ACCENT.crestTop,
                    borderColor: ACCENT.edge,
                  },
                ]}
              >
                <Text style={styles.thresholdBadgeText}>2</Text>
              </View>
              <Text style={styles.ruleText} testID="city-rule-3">
                <Text style={styles.ruleLead}>2 de simpatía:</Text> puedes
                comprar la ciudad.
              </Text>
            </View>

            <View
              style={[
                styles.ruleCard,
                styles.thresholdCard,
                {
                  borderColor: withAlpha(ACCENT.titleSoft, 0.68),
                  backgroundColor: withAlpha(ACCENT.bannerTop, 0.9),
                },
              ]}
            >
              <View
                style={[
                  styles.thresholdBadge,
                  {
                    backgroundColor: ACCENT.pip,
                    borderColor: ACCENT.pipBright,
                  },
                ]}
              >
                <Text
                  style={[styles.thresholdBadgeText, styles.thresholdBadgeTextLit]}
                >
                  4+
                </Text>
              </View>
              <Text style={styles.ruleText} testID="city-rule-4">
                <Text style={styles.ruleLead}>
                  4 o más de simpatía:
                </Text>{' '}
                la ciudad es otorgada sin pago.
              </Text>
            </View>

            <View
              style={[
                styles.currentCard,
                {
                  borderColor: withAlpha(ACCENT.edge, 0.45),
                  backgroundColor: 'rgba(0, 0, 0, 0.24)',
                },
              ]}
            >
              <View style={styles.currentTop}>
                <Text style={styles.currentKicker}>TU SIMPATÍA ACTUAL</Text>
                <View
                  style={[
                    styles.currentValueChip,
                    {
                      backgroundColor: ACCENT.crestTop,
                      borderColor: ACCENT.edge,
                    },
                  ]}
                >
                  <Text style={styles.currentValue} testID="cities-current-value">
                    {sympathy}
                  </Text>
                </View>
              </View>
              <Text style={styles.currentStatus} testID="cities-current-status">
                {cityStatus(sympathy)}
              </Text>
            </View>

            <Text style={styles.footnote}>
              Ajusta tu Simpatía con el contador interior de Misiones exitosas.
            </Text>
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
    maxWidth: 400,
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: '#644786',
    overflow: 'hidden',
    backgroundColor: '#0B090E',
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
    borderColor: 'rgba(196, 163, 220, 0.5)',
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
    borderColor: 'rgba(196, 163, 220, 0.5)',
    borderBottomRightRadius: 6,
    zIndex: 2,
  },
  header: {
    paddingHorizontal: 18,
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
    fontSize: 8.6,
    letterSpacing: 2.1,
    color: '#D8C3E8',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#5D4A73',
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
  },
  pressed: {
    opacity: 0.78,
    transform: [{ scale: 0.98 }],
  },
  hero: {
    alignItems: 'center',
    marginTop: 4,
  },
  cityBadge: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 1.5,
    borderColor: ACCENT.border,
    backgroundColor: ACCENT.bannerTop,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 5,
    shadowColor: ACCENT.glow,
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
  },
  title: {
    fontFamily: fonts.display,
    fontSize: 34,
    lineHeight: 37,
    color: '#F1E4FA',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 2,
  },
  subtitle: {
    fontFamily: fonts.label,
    fontSize: 8.8,
    letterSpacing: 2.1,
    color: ACCENT.titleSoft,
    marginTop: 2,
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 10,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(166, 120, 214, 0.34)',
  },
  scroll: {
    flexShrink: 1,
  },
  scrollContent: {
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 16,
    gap: 8,
  },
  ruleCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    borderWidth: 1,
    borderRadius: 13,
    paddingHorizontal: 11,
    paddingVertical: 10,
  },
  thresholdCard: {
    alignItems: 'center',
  },
  ruleNumber: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: withAlpha(ACCENT.edge, 0.7),
    backgroundColor: withAlpha(ACCENT.crestTop, 0.9),
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 1,
  },
  ruleNumberText: {
    fontFamily: fonts.label,
    fontSize: 9.5,
    color: ACCENT.title,
  },
  thresholdBadge: {
    minWidth: 32,
    height: 27,
    borderRadius: 9,
    borderWidth: 1.2,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 5,
  },
  thresholdBadgeText: {
    fontFamily: fonts.number,
    fontSize: 14,
    lineHeight: 19,
    color: ACCENT.title,
    includeFontPadding: false,
  },
  thresholdBadgeTextLit: {
    color: '#251437',
  },
  ruleText: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 12.4,
    lineHeight: 19.5,
    letterSpacing: 0.15,
    color: '#E0D5E8',
    paddingTop: 1,
  },
  ruleLead: {
    fontFamily: fonts.label,
    fontSize: 11.2,
    letterSpacing: 0.35,
    color: '#F1DDFC',
  },
  currentCard: {
    borderWidth: 1,
    borderRadius: 13,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginTop: 2,
  },
  currentTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  currentKicker: {
    fontFamily: fonts.label,
    fontSize: 8.4,
    letterSpacing: 1.8,
    color: '#C4A3DC',
  },
  currentValueChip: {
    minWidth: 42,
    height: 28,
    borderRadius: 9,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  currentValue: {
    fontFamily: fonts.number,
    fontSize: 15,
    lineHeight: 20,
    color: '#F1E4FA',
    includeFontPadding: false,
  },
  currentStatus: {
    fontFamily: fonts.body,
    fontSize: 12,
    lineHeight: 18,
    color: '#E6DCEF',
    marginTop: 5,
  },
  footnote: {
    fontFamily: fonts.body,
    fontSize: 9.6,
    lineHeight: 14,
    color: '#9E93A6',
    textAlign: 'center',
    marginTop: 2,
  },
});
