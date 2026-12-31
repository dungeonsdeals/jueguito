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
import Svg, { Circle, Path } from 'react-native-svg';

import {
  getPropertyAccent,
  type EffectRow,
  type Property,
  type PropertyBlock,
} from '../properties';
import { colors, fonts } from '../theme';
import type { CounterAccent } from '../types';
import { MedievalBackdrop } from './MedievalBackdrop';
import { PropertyGlyph } from './PropertyGlyph';

interface PropertyScreenProps {
  property: Property;
  onBack: () => void;
  onChangeProperty: () => void;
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
    <Svg width={14} height={12} viewBox="0 0 16 14">
      <Path
        d="M6.4 1.8 L1.8 7 L6.4 12.2 M2.2 7 H14.4"
        fill="none"
        stroke={color}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

function SwapIcon({ color }: { color: string }) {
  return (
    <Svg width={14} height={13} viewBox="0 0 16 15">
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

function CoinIcon({ size = 12, color }: { size?: number; color: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Circle cx="12" cy="12" r="9" fill="none" stroke={color} strokeWidth="1.8" />
      <Circle
        cx="12"
        cy="12"
        r="5.4"
        fill="none"
        stroke={color}
        strokeWidth="1.1"
        strokeOpacity="0.65"
      />
      <Path d="M12 8.6 L15.4 12 L12 15.4 L8.6 12 Z" fill={color} />
    </Svg>
  );
}

function heroTitleSize(name: string): number {
  if (name.length <= 7) return 48;
  if (name.length <= 10) return 44;
  if (name.length <= 15) return 40;
  if (name.length <= 19) return 35;
  return 31;
}

function EffectRowView({
  row,
  accent,
}: {
  row: EffectRow;
  accent: CounterAccent;
}) {
  return (
    <View
      style={[
        styles.effectRow,
        { borderLeftColor: accent.border, backgroundColor: 'rgba(0, 0, 0, 0.24)' },
      ]}
    >
      <View style={styles.effectHeader}>
        <Diamond size={6} color={accent.titleSoft} />
        <Text style={[styles.effectLabel, { color: accent.title }]}>
          {row.label.toUpperCase()}
        </Text>
      </View>

      {row.text ? <Text style={styles.effectText}>{row.text}</Text> : null}

      {row.outcomes ? (
        <View
          style={[
            styles.outcomes,
            row.text ? styles.outcomesAfterText : styles.outcomesFirst,
          ]}
        >
          {row.outcomes.map((outcome, index) => (
            <View key={index} style={styles.outcomeRow}>
              <View
                style={[
                  styles.rollChip,
                  { backgroundColor: accent.crestTop, borderColor: accent.edge },
                ]}
              >
                <Text
                  style={[styles.rollText, { color: accent.title }]}
                  numberOfLines={1}
                  maxFontSizeMultiplier={1.1}
                >
                  {outcome.roll}
                </Text>
              </View>
              <Text style={styles.outcomeText}>{outcome.text}</Text>
            </View>
          ))}
        </View>
      ) : null}
    </View>
  );
}

function BlockView({
  block,
  accent,
}: {
  block: PropertyBlock;
  accent: CounterAccent;
}) {
  switch (block.type) {
    case 'heading':
      return (
        <View style={styles.headingRow}>
          <View style={[styles.headingRule, { backgroundColor: accent.border }]} />
          <Text style={[styles.headingText, { color: accent.title }]}>
            {block.text.toUpperCase()}
          </Text>
          <View style={[styles.headingRule, { backgroundColor: accent.border }]} />
        </View>
      );

    case 'bullets':
      return (
        <View style={styles.bullets}>
          {block.items.map((item, index) => (
            <View key={index} style={styles.bulletRow}>
              <View
                style={[styles.bulletMark, { backgroundColor: accent.titleSoft }]}
              />
              <Text style={[styles.bodyText, styles.bulletText]}>{item}</Text>
            </View>
          ))}
        </View>
      );

    case 'rows':
      return (
        <View style={styles.effectRows}>
          {block.rows.map((row, index) => (
            <EffectRowView key={index} row={row} accent={accent} />
          ))}
        </View>
      );

    case 'callout':
      return (
        <View
          style={[
            styles.callout,
            {
              backgroundColor: accent.bannerTop,
              borderColor: accent.edge,
            },
          ]}
        >
          <View style={styles.calloutMark}>
            <Diamond size={7} color={accent.title} />
          </View>
          <Text style={[styles.calloutText, { color: accent.title }]}>
            {block.text}
          </Text>
        </View>
      );

    case 'text':
    default:
      return <Text style={styles.bodyText}>{block.text}</Text>;
  }
}

/**
 * Pantalla de descripción de una propiedad. Se abre al elegir un título en el
 * menú desplegable de la barra «Propiedades».
 */
export function PropertyScreen({
  property,
  onBack,
  onChangeProperty,
}: PropertyScreenProps) {
  const { width } = useWindowDimensions();
  const enter = useRef(new Animated.Value(0)).current;
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const accent = getPropertyAccent(property);
  const horizontalPadding = width < 360 ? 14 : 18;
  const titleSize = heroTitleSize(property.name);

  useEffect(() => {
    const useNativeDriver = Platform.OS !== 'web';
    Animated.timing(enter, {
      toValue: 1,
      duration: 260,
      useNativeDriver,
    }).start();
  }, [enter]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }, [property.id]);

  const translateY = enter.interpolate({
    inputRange: [0, 1],
    outputRange: [14, 0],
  });

  const taxZero = property.tax === 0;

  return (
    <View style={styles.root} testID="property-screen">
      <MedievalBackdrop />

      <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
        <Animated.View
          style={[
            styles.flex,
            { opacity: enter, transform: [{ translateY }] },
          ]}
        >
          <ScrollView
            ref={scrollRef}
            style={styles.scroll}
            contentContainerStyle={[
              styles.scrollContent,
              { paddingHorizontal: horizontalPadding },
            ]}
            showsVerticalScrollIndicator={false}
            bounces={false}
            overScrollMode="never"
          >
            <View style={styles.page}>
              <View style={styles.topBar}>
                <Pressable
                  onPress={onBack}
                  accessibilityRole="button"
                  accessibilityLabel="Volver a los contadores"
                  testID="property-back"
                  hitSlop={8}
                  style={({ pressed }) => [
                    styles.backButton,
                    pressed && styles.pressed,
                  ]}
                >
                  <BackArrow color={colors.goldBright} />
                  <Text style={styles.backText}>VOLVER</Text>
                </Pressable>

                <View style={styles.topBrand}>
                  <Diamond size={5} color={colors.goldDeep} />
                  <Text style={styles.topBrandText}>DUNGEON DEALS</Text>
                  <Diamond size={5} color={colors.goldDeep} />
                </View>

                <View style={styles.topSpacer} />
              </View>

              <View style={styles.hero}>
                <View
                  style={[
                    styles.medallionOuter,
                    {
                      borderColor: accent.border,
                      shadowColor: accent.glow,
                    },
                  ]}
                >
                  <LinearGradient
                    colors={[accent.bannerTop, accent.bannerBottom]}
                    style={[styles.medallionFill, { borderColor: accent.edge }]}
                  >
                    <PropertyGlyph
                      name={property.glyph}
                      size={34}
                      color={accent.title}
                      strokeWidth={1.55}
                    />
                  </LinearGradient>
                </View>

                <View style={styles.kickerRow}>
                  <View
                    style={[styles.kickerLine, { backgroundColor: accent.border }]}
                  />
                  <Diamond size={5} color={accent.titleSoft} />
                  <Text style={[styles.kicker, { color: accent.titleSoft }]}>
                    PROPIEDAD
                  </Text>
                  <Diamond size={5} color={accent.titleSoft} />
                  <View
                    style={[styles.kickerLine, { backgroundColor: accent.border }]}
                  />
                </View>

                <Text
                  style={[
                    styles.heroTitle,
                    {
                      fontSize: titleSize,
                      lineHeight: Math.round(titleSize * 1.04),
                    },
                  ]}
                  testID="property-title"
                  accessibilityRole="header"
                  maxFontSizeMultiplier={1.08}
                >
                  {property.name}
                </Text>

                {property.tagline ? (
                  <Text style={[styles.tagline, { color: accent.titleSoft }]}>
                    {property.tagline.toUpperCase()}
                  </Text>
                ) : null}

                {property.tax !== undefined || property.copies !== undefined ? (
                  <View style={styles.badgeRow}>
                    {property.tax !== undefined ? (
                      <View
                        style={[
                          styles.badge,
                          {
                            backgroundColor: accent.bannerTop,
                            borderColor: accent.border,
                          },
                        ]}
                        testID="property-tax"
                      >
                        <CoinIcon
                          size={12}
                          color={taxZero ? '#BDB29D' : accent.title}
                        />
                        <Text
                          style={[
                            styles.badgeText,
                            { color: taxZero ? '#CFC4AE' : accent.title },
                          ]}
                        >
                          IMPUESTO {property.tax}
                        </Text>
                      </View>
                    ) : null}

                    {property.copies !== undefined ? (
                      <View
                        style={[
                          styles.badge,
                          {
                            backgroundColor: accent.bannerTop,
                            borderColor: accent.border,
                          },
                        ]}
                        testID="property-copies"
                      >
                        <Diamond size={7} color={accent.titleSoft} />
                        <Text style={[styles.badgeText, { color: accent.title }]}>
                          ×{property.copies}
                        </Text>
                      </View>
                    ) : null}
                  </View>
                ) : null}
              </View>

              <View style={styles.cardShadow}>
                <View style={[styles.card, { borderColor: accent.border }]}>
                  <LinearGradient
                    colors={['#1B241D', '#121914', '#0C110E']}
                    locations={[0, 0.5, 1]}
                    style={StyleSheet.absoluteFill}
                  />
                  <View style={styles.cardOrnament}>
                    <View
                      style={[styles.cardRule, { backgroundColor: accent.border }]}
                    />
                    <Diamond size={7} color={accent.titleSoft} />
                    <View
                      style={[styles.cardRule, { backgroundColor: accent.border }]}
                    />
                  </View>

                  <View style={styles.blocks}>
                    {property.blocks.map((block, index) => (
                      <BlockView key={index} block={block} accent={accent} />
                    ))}
                  </View>
                </View>
              </View>

              <View style={styles.actions}>
                <Pressable
                  onPress={onChangeProperty}
                  accessibilityRole="button"
                  accessibilityLabel="Cambiar de propiedad"
                  testID="property-change"
                  style={({ pressed }) => [
                    styles.actionButton,
                    styles.changeButton,
                    pressed && styles.pressed,
                  ]}
                >
                  <SwapIcon color={colors.goldBright} />
                  <Text style={styles.changeText}>CAMBIAR</Text>
                </Pressable>

                <Pressable
                  onPress={onBack}
                  accessibilityRole="button"
                  accessibilityLabel="Volver a los contadores"
                  testID="property-back-bottom"
                  style={({ pressed }) => [
                    styles.actionButton,
                    styles.primaryWrap,
                    pressed && styles.pressed,
                  ]}
                >
                  <LinearGradient
                    colors={['#F2D489', '#CA9A4C', '#A57437']}
                    locations={[0, 0.55, 1]}
                    start={{ x: 0.5, y: 0 }}
                    end={{ x: 0.5, y: 1 }}
                    style={styles.primaryFill}
                  >
                    <Text style={styles.primaryText}>VOLVER</Text>
                  </LinearGradient>
                </Pressable>
              </View>
            </View>
          </ScrollView>
        </Animated.View>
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
  flex: {
    flex: 1,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    alignItems: 'center',
    paddingTop: 4,
    paddingBottom: 10,
  },
  page: {
    width: '100%',
    maxWidth: 460,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  backButton: {
    minWidth: 92,
    height: 34,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(231, 191, 106, 0.36)',
    backgroundColor: 'rgba(8, 11, 9, 0.55)',
  },
  backText: {
    fontFamily: fonts.label,
    fontSize: 9.5,
    letterSpacing: 1.6,
    color: colors.goldBright,
  },
  topBrand: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    paddingHorizontal: 4,
  },
  topBrandText: {
    fontFamily: fonts.label,
    fontSize: 8.5,
    letterSpacing: 1.9,
    color: '#C9B38A',
    textShadowColor: 'rgba(0, 0, 0, 0.7)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
  topSpacer: {
    minWidth: 92,
  },
  hero: {
    alignItems: 'center',
    paddingTop: 4,
    paddingBottom: 14,
  },
  medallionOuter: {
    width: 68,
    height: 68,
    borderRadius: 34,
    borderWidth: 1.5,
    padding: 4,
    backgroundColor: 'rgba(8, 12, 9, 0.72)',
    shadowOpacity: 0.55,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
    marginBottom: 10,
  },
  medallionFill: {
    flex: 1,
    borderRadius: 28,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  kickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    marginBottom: 6,
  },
  kickerLine: {
    width: 24,
    height: 1,
    opacity: 0.8,
  },
  kicker: {
    fontFamily: fonts.label,
    fontSize: 8.6,
    letterSpacing: 2.4,
  },
  heroTitle: {
    fontFamily: fonts.display,
    fontStyle: 'normal',
    fontWeight: '800',
    letterSpacing: 0.8,
    color: '#F5E5C4',
    textAlign: 'center',
    textShadowColor: 'rgba(0, 0, 0, 0.85)',
    textShadowOffset: { width: 0, height: 2.5 },
    textShadowRadius: 2,
    paddingHorizontal: 2,
  },
  tagline: {
    fontFamily: fonts.labelSoft,
    fontSize: 9.5,
    letterSpacing: 2.2,
    textTransform: 'uppercase',
    marginTop: 6,
    textAlign: 'center',
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 10,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 27,
    paddingHorizontal: 11,
    borderRadius: 999,
    borderWidth: 1,
  },
  badgeText: {
    fontFamily: fonts.label,
    fontSize: 9.3,
    letterSpacing: 1.5,
  },
  cardShadow: {
    borderRadius: 21,
    backgroundColor: '#0C110E',
    shadowColor: '#000000',
    shadowOpacity: 0.5,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
  card: {
    borderRadius: 21,
    borderWidth: 1.2,
    overflow: 'hidden',
    paddingHorizontal: 16,
    paddingTop: 13,
    paddingBottom: 17,
  },
  cardOrnament: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 13,
  },
  cardRule: {
    width: 42,
    height: 1,
    opacity: 0.8,
  },
  blocks: {
    gap: 12,
  },
  bodyText: {
    fontFamily: fonts.body,
    fontSize: 12.8,
    lineHeight: 21.5,
    letterSpacing: 0.15,
    color: '#DCD1BB',
  },
  headingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
    marginTop: 3,
  },
  headingRule: {
    flex: 1,
    maxWidth: 40,
    height: 1,
    opacity: 0.9,
  },
  headingText: {
    flexShrink: 1,
    fontFamily: fonts.display,
    fontWeight: '800',
    fontSize: 22,
    lineHeight: 25,
    letterSpacing: 1,
    textAlign: 'center',
    textTransform: 'uppercase',
    textShadowColor: 'rgba(0, 0, 0, 0.7)',
    textShadowOffset: { width: 0, height: 1.5 },
    textShadowRadius: 2,
  },
  bullets: {
    gap: 8,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  bulletMark: {
    width: 5,
    height: 5,
    borderRadius: 1,
    transform: [{ rotate: '45deg' }],
    marginTop: 8,
    marginRight: 11,
    marginLeft: 3,
  },
  bulletText: {
    flex: 1,
  },
  effectRows: {
    gap: 9,
  },
  effectRow: {
    borderLeftWidth: 2.5,
    borderRadius: 11,
    paddingHorizontal: 11,
    paddingVertical: 9,
  },
  effectHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  effectLabel: {
    fontFamily: fonts.label,
    fontSize: 9.6,
    letterSpacing: 1.9,
  },
  effectText: {
    fontFamily: fonts.body,
    fontSize: 12.6,
    lineHeight: 20.5,
    letterSpacing: 0.15,
    color: '#DCD1BB',
    marginTop: 4,
  },
  outcomes: {
    gap: 6,
  },
  outcomesAfterText: {
    marginTop: 7,
  },
  outcomesFirst: {
    marginTop: 7,
  },
  outcomeRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 9,
  },
  rollChip: {
    width: 58,
    minHeight: 25,
    paddingVertical: 4,
    paddingHorizontal: 3,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rollText: {
    fontFamily: fonts.label,
    fontSize: 9.2,
    letterSpacing: 0.3,
    textAlign: 'center',
  },
  outcomeText: {
    flex: 1,
    fontFamily: fonts.body,
    fontSize: 12.6,
    lineHeight: 19.5,
    letterSpacing: 0.15,
    color: '#DCD1BB',
    paddingTop: 2.5,
  },
  callout: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 9,
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  calloutMark: {
    marginTop: 6,
  },
  calloutText: {
    flex: 1,
    fontFamily: fonts.labelSoft,
    fontSize: 11.8,
    lineHeight: 19.5,
    letterSpacing: 0.35,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 16,
  },
  actionButton: {
    flex: 1,
    height: 46,
    borderRadius: 13,
  },
  changeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1,
    borderColor: '#7B6540',
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
  },
  changeText: {
    fontFamily: fonts.label,
    fontSize: 11,
    letterSpacing: 1.7,
    color: colors.goldBright,
  },
  primaryWrap: {
    borderWidth: 1,
    borderColor: '#F7E3AE',
    overflow: 'hidden',
  },
  primaryFill: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryText: {
    fontFamily: fonts.label,
    fontSize: 11,
    letterSpacing: 1.7,
    color: '#2A1A08',
  },
  pressed: {
    opacity: 0.86,
    transform: [{ scale: 0.98 }],
  },
});
