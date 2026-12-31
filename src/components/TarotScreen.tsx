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
import {
  getTarotCategory,
  getTarotRank,
  TAROT_CARD_COUNT,
  TAROT_CATEGORIES,
  TAROT_RANK_LABELS,
  type TarotCategoryId,
  type TarotGlyphName,
  type TarotRank,
} from '../tarot';
import { colors, fonts, withAlpha } from '../theme';
import type { CounterAccent } from '../types';
import { MedievalBackdrop } from './MedievalBackdrop';
import { ScreenTopBar } from './ScreenTopBar';

interface TarotScreenProps {
  category: TarotCategoryId | null;
  onSelectCategory: (id: TarotCategoryId) => void;
  onBackToCategories: () => void;
  onBackToHub: () => void;
}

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

/** Iconos de los cinco palos del taroc. */
function TarotGlyph({
  glyph,
  color,
  accent,
}: {
  glyph: TarotGlyphName;
  color: string;
  accent: CounterAccent;
}) {
  if (glyph === 'arcanos') {
    return (
      <Svg width="100%" height="100%" viewBox="0 0 32 32">
        <Circle cx="16" cy="16" r="6.2" fill="none" stroke={color} strokeWidth="1.8" />
        <Path
          d="M16 3.2 L17.7 9.6 L16 12 L14.3 9.6 Z M16 28.8 L17.7 22.4 L16 20 L14.3 22.4 Z M3.2 16 L9.6 14.3 L12 16 L9.6 17.7 Z M28.8 16 L22.4 14.3 L20 16 L22.4 17.7 Z"
          fill={color}
        />
        <Path
          d="M6.9 6.9 L12.2 10.8 M25.1 6.9 L19.8 10.8 M6.9 25.1 L12.2 21.2 M25.1 25.1 L19.8 21.2"
          fill="none"
          stroke={accent.titleSoft}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <Path d="M16 12.4 L19.2 16 L16 19.6 L12.8 16 Z" fill={color} />
      </Svg>
    );
  }

  if (glyph === 'copas') {
    return (
      <Svg width="100%" height="100%" viewBox="0 0 32 32">
        <Path
          d="M8 5 H24 V11.5 C24 16.8 20.5 20.2 16 20.2 C11.5 20.2 8 16.8 8 11.5 Z"
          fill={color}
          stroke="#23150B"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <Path
          d="M11.5 8 H20.5"
          fill="none"
          stroke={accent.edgeBright}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <Path
          d="M16 20.2 V25.4 M11 27.2 C11 25.8 13.2 24.8 16 24.8 C18.8 24.8 21 25.8 21 27.2 Z"
          fill={color}
          stroke="#23150B"
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Circle cx="16" cy="10.6" r="1.6" fill={accent.edgeBright} fillOpacity="0.75" />
      </Svg>
    );
  }

  if (glyph === 'bastos') {
    return (
      <Svg width="100%" height="100%" viewBox="0 0 32 32">
        <Path
          d="M7 26 L25 6"
          fill="none"
          stroke={color}
          strokeWidth="3.1"
          strokeLinecap="round"
        />
        <Path
          d="M12.5 19.6 C10.2 18.8 9.2 16.8 9.5 14.8 C11.5 15.2 13 16.6 13.4 18.4 Z M19 13 C16.8 12.4 15.7 10.6 15.9 8.6 C17.9 8.9 19.4 10.3 19.8 12 Z M21.6 22.6 C19.8 22.9 18 22 17 20.3 C18.7 19.5 20.8 19.8 22.3 21 Z"
          fill={accent.titleSoft}
          stroke="#1A2214"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        <Path
          d="M9 24 L23.5 8"
          fill="none"
          stroke={accent.edgeBright}
          strokeOpacity="0.55"
          strokeWidth="1"
          strokeLinecap="round"
        />
      </Svg>
    );
  }

  if (glyph === 'oros') {
    return (
      <Svg width="100%" height="100%" viewBox="0 0 32 32">
        <Circle
          cx="16"
          cy="16"
          r="11.6"
          fill={color}
          stroke="#2A1A08"
          strokeWidth="1.4"
        />
        <Circle
          cx="16"
          cy="16"
          r="8.4"
          fill="none"
          stroke="#2A1A08"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <Path
          d="M16 10.2 L21.8 16 L16 21.8 L10.2 16 Z"
          fill={accent.crestTop}
          stroke="#2A1A08"
          strokeWidth="0.9"
        />
        <Path d="M16 12.8 L19.2 16 L16 19.2 L12.8 16 Z" fill={accent.edgeBright} />
      </Svg>
    );
  }

  return (
    <Svg width="100%" height="100%" viewBox="0 0 32 32">
      <Path
        d="M16 3 L19.4 7.2 V18 H12.6 V7.2 Z"
        fill={color}
        stroke="#2A150D"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <Path
        d="M16 5.6 V16.2"
        fill="none"
        stroke="#2A150D"
        strokeOpacity="0.45"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <Path
        d="M8.6 18 H23.4 L21.8 21.2 H10.2 Z"
        fill={accent.edgeBright}
        stroke="#2A150D"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <Path
        d="M14.7 21.2 H17.3 V26 H14.7 Z"
        fill={color}
        stroke="#2A150D"
        strokeWidth="1"
      />
      <Circle
        cx="16"
        cy="27.2"
        r="2.2"
        fill={accent.edgeBright}
        stroke="#2A150D"
        strokeWidth="1"
      />
    </Svg>
  );
}

/**
 * Iconos de las figuras de los palos menores: corona de rey para el Rey,
 * armadura para el Caballero, mensaje para la Sota y corona de reina para la
 * Reina.
 */
function TarotRankIcon({
  rank,
  color,
  accent,
  size = 16,
}: {
  rank: TarotRank;
  color: string;
  accent: CounterAccent;
  size?: number;
}) {
  const dark = '#2A150D';

  if (rank === 'rey') {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path
          d="M5 16.2 L3.6 8 L8.2 11.2 L12 5.4 L15.8 11.2 L20.4 8 L19 16.2 Z"
          fill={color}
          stroke={dark}
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        <Path
          d="M4.6 16.2 H19.4 V19.2 H4.6 Z"
          fill={color}
          stroke={dark}
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <Path
          d="M12 1.2 V4.6 M10.3 2.5 H13.7"
          fill="none"
          stroke={accent.edgeBright}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <Circle cx="8.1" cy="13.7" r="0.95" fill={accent.edgeBright} />
        <Circle cx="12" cy="14.4" r="1.05" fill={accent.edgeBright} />
        <Circle cx="15.9" cy="13.7" r="0.95" fill={accent.edgeBright} />
      </Svg>
    );
  }

  if (rank === 'reina') {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path
          d="M5.2 16 L4.2 9.4 C6.2 11.4 8.4 11.4 10 9.6 L12 6.4 L14 9.6 C15.6 11.4 17.8 11.4 19.8 9.4 L18.8 16 Z"
          fill={color}
          stroke={dark}
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        <Path
          d="M4.8 16 H19.2 V19.2 H4.8 Z"
          fill={color}
          stroke={dark}
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <Circle
          cx="4.2"
          cy="8.2"
          r="1.3"
          fill={accent.edgeBright}
          stroke={dark}
          strokeWidth="0.7"
        />
        <Circle
          cx="12"
          cy="5.2"
          r="1.5"
          fill={accent.edgeBright}
          stroke={dark}
          strokeWidth="0.7"
        />
        <Circle
          cx="19.8"
          cy="8.2"
          r="1.3"
          fill={accent.edgeBright}
          stroke={dark}
          strokeWidth="0.7"
        />
        <Path
          d="M12 13.1 L13.1 14.5 L12 15.9 L10.9 14.5 Z"
          fill={dark}
          fillOpacity="0.62"
        />
        <Circle cx="8.4" cy="14.5" r="0.75" fill={dark} fillOpacity="0.5" />
        <Circle cx="15.6" cy="14.5" r="0.75" fill={dark} fillOpacity="0.5" />
      </Svg>
    );
  }

  if (rank === 'caballero') {
    return (
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path
          d="M9 3.6 L6.2 5 L4.2 8.2 L6.8 9.6 V20.4 H17.2 V9.6 L19.8 8.2 L17.8 5 L15 3.6 C14.2 5.2 13.2 6 12 6 C10.8 6 9.8 5.2 9 3.6 Z"
          fill={color}
          stroke={dark}
          strokeWidth="1.15"
          strokeLinejoin="round"
        />
        <Path
          d="M12 6.8 V19.6"
          fill="none"
          stroke={dark}
          strokeOpacity="0.55"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
        <Path
          d="M8.2 12.4 H15.8 M8.2 15.4 H15.8"
          fill="none"
          stroke={dark}
          strokeOpacity="0.45"
          strokeWidth="0.85"
          strokeLinecap="round"
        />
        <Circle cx="6.5" cy="7.8" r="0.85" fill={accent.edgeBright} />
        <Circle cx="17.5" cy="7.8" r="0.85" fill={accent.edgeBright} />
        <Path
          d="M10.2 18.2 H13.8"
          fill="none"
          stroke={accent.edgeBright}
          strokeWidth="1"
          strokeLinecap="round"
        />
      </Svg>
    );
  }

  // Sota: mensaje (sobre cerrado).
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        d="M5 6 H19 C20.1 6 21 6.9 21 8 V16.4 C21 17.5 20.1 18.4 19 18.4 H5 C3.9 18.4 3 17.5 3 16.4 V8 C3 6.9 3.9 6 5 6 Z"
        fill={color}
        stroke={dark}
        strokeWidth="1.15"
        strokeLinejoin="round"
      />
      <Path
        d="M4 7.6 L12 13.4 L20 7.6"
        fill="none"
        stroke={dark}
        strokeWidth="1.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M4.8 17.2 L9.4 12.8 M19.2 17.2 L14.6 12.8"
        fill="none"
        stroke={dark}
        strokeOpacity="0.45"
        strokeWidth="0.85"
        strokeLinecap="round"
      />
      <Circle
        cx="12"
        cy="13.5"
        r="1.7"
        fill={accent.edgeBright}
        stroke={dark}
        strokeWidth="0.75"
      />
    </Svg>
  );
}

function markFontSize(mark: string): number {
  if (mark.length <= 2) return 15;
  if (mark.length === 3) return 13;
  if (mark.length === 4) return 11.4;
  if (mark.length === 5) return 9.8;
  if (mark.length === 7) return 8.2;
  return 7.3;
}

/**
 * Pantalla «DLC taroc»: cinco cuadritos por palo y, al elegir uno, el listado
 * completo de sus cartas con el efecto de cada una.
 */
export function TarotScreen({
  category: categoryId,
  onSelectCategory,
  onBackToCategories,
  onBackToHub,
}: TarotScreenProps) {
  const { width } = useWindowDimensions();
  const scrollRef = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const horizontalPadding = width < 360 ? 14 : width < 374 ? 16 : 18;
  const contentWidth = Math.min(width, 460) - horizontalPadding * 2;
  const tileGap = 10;
  const tileWidth = Math.floor((contentWidth - tileGap) / 2);
  const category = categoryId ? getTarotCategory(categoryId) : null;
  const accent = category ? ACCENTS[category.accentKey] : ACCENTS.violet;

  useEffect(() => {
    scrollRef.current?.scrollTo({ y: 0, animated: false });
  }, [categoryId]);

  return (
    <View style={styles.root} testID="tarot-screen">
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
              { paddingHorizontal: horizontalPadding },
            ]}
          >
            {category ? (
              <>
                <ScreenTopBar
                  onBack={onBackToCategories}
                  backLabel="DLC TAROC"
                  backAccessibilityLabel="Volver a los palos del DLC taroc"
                  backTestID="tarot-back"
                />

                <View style={styles.listHero}>
                  <View
                    style={[
                      styles.heroGlyphBadge,
                      {
                        backgroundColor: accent.bannerTop,
                        borderColor: accent.edge,
                        shadowColor: accent.glow,
                      },
                    ]}
                  >
                    <View style={styles.heroGlyphBox}>
                      <TarotGlyph
                        glyph={category.glyph}
                        color={accent.title}
                        accent={accent}
                      />
                    </View>
                  </View>

                  <View style={styles.heroEyebrowRow}>
                    <Diamond color={accent.titleSoft} size={5} />
                    <Text style={[styles.heroEyebrow, { color: accent.titleSoft }]}>
                      PALO {category.index} DE 5
                    </Text>
                    <Diamond color={accent.titleSoft} size={5} />
                  </View>

                  <Text
                    style={styles.heroTitle}
                    testID="tarot-category-title"
                    accessibilityRole="header"
                    maxFontSizeMultiplier={1.08}
                  >
                    {category.name}
                  </Text>
                  <Text style={[styles.heroMeta, { color: accent.titleSoft }]}>
                    {category.cards.length} CARTAS
                  </Text>
                </View>

                <View style={styles.cardsList}>
                  {category.cards.map((card, index) => {
                    const longMark = card.mark.length > 5;
                    const rank = getTarotRank(card.mark);
                    return (
                      <View
                        key={`${category.id}-${card.mark}-${card.name}`}
                        testID={`tarot-card-${category.id}-${index}`}
                        style={[
                          styles.cardRow,
                          {
                            borderColor: withAlpha(accent.border, 0.5),
                            backgroundColor: 'rgba(11, 15, 12, 0.76)',
                          },
                        ]}
                      >
                        <View
                          style={[
                            styles.cardMark,
                            {
                              backgroundColor: accent.crestTop,
                              borderColor: accent.edge,
                            },
                            longMark && !rank && styles.cardMarkLong,
                            rank && styles.cardMarkRank,
                          ]}
                        >
                          {rank ? (
                            <View
                              style={styles.cardRankIcon}
                              testID={`tarot-rank-${rank}`}
                              accessibilityRole="image"
                              accessibilityLabel={TAROT_RANK_LABELS[rank]}
                            >
                              <TarotRankIcon
                                rank={rank}
                                color={accent.title}
                                accent={accent}
                                size={17}
                              />
                            </View>
                          ) : null}
                          <Text
                            style={[
                              styles.cardMarkText,
                              {
                                color: accent.title,
                                fontSize:
                                  rank === 'caballero'
                                    ? 6.15
                                    : longMark
                                      ? markFontSize(card.mark)
                                      : markFontSize(card.mark) + 0.6,
                                letterSpacing: rank === 'caballero' ? 0.1 : 0.2,
                              },
                            ]}
                            numberOfLines={1}
                            maxFontSizeMultiplier={1.05}
                          >
                            {card.mark}
                          </Text>
                        </View>

                        <View style={styles.cardBody}>
                          <Text
                            style={[styles.cardName, { color: accent.title }]}
                            maxFontSizeMultiplier={1.15}
                          >
                            {card.name}
                          </Text>
                          <Text style={styles.cardEffect}>{card.effect}</Text>
                        </View>
                      </View>
                    );
                  })}
                </View>

                <Pressable
                  onPress={onBackToCategories}
                  accessibilityRole="button"
                  accessibilityLabel="Volver a los cinco palos del DLC taroc"
                  testID="tarot-back-bottom"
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
                      VOLVER A LOS PALOS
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
                  backTestID="tarot-back"
                />

                <View style={styles.hero}>
                  <View style={styles.heroEyebrowRow}>
                    <Diamond color="#C4A3DC" size={5} />
                    <Text style={[styles.heroEyebrow, { color: '#C4A3DC' }]}>
                      DLC TAROC
                    </Text>
                    <Diamond color="#C4A3DC" size={5} />
                  </View>
                  <Text
                    style={styles.heroTitle}
                    testID="tarot-title"
                    accessibilityRole="header"
                    maxFontSizeMultiplier={1.08}
                  >
                    DLC taroc
                  </Text>
                  <Text style={styles.heroSub}>
                    {TAROT_CATEGORIES.length} PALOS · {TAROT_CARD_COUNT} CARTAS
                  </Text>
                  <Text style={styles.heroDescription}>
                    Elige un cuadro para descubrir sus cartas y efectos.
                  </Text>
                </View>

                <View style={styles.categoryGrid}>
                  {TAROT_CATEGORIES.map((item) => {
                    const itemAccent = ACCENTS[item.accentKey];
                    const isWide = item.id === 'espadas';

                    return (
                      <Pressable
                        key={item.id}
                        onPress={() => onSelectCategory(item.id)}
                        accessibilityRole="button"
                        accessibilityLabel={`${item.label}, ${item.cards.length} cartas`}
                        testID={`tarot-category-${item.id}`}
                        style={({ pressed }) => [
                          styles.tileShadow,
                          {
                            width: isWide ? contentWidth : tileWidth,
                            marginBottom: tileGap,
                            shadowColor: itemAccent.glow,
                          },
                          pressed && styles.tilePressed,
                        ]}
                      >
                        <LinearGradient
                          colors={[
                            withAlpha(itemAccent.bannerTop, 0.96),
                            '#121913',
                            '#0B0F0C',
                          ]}
                          locations={[0, 0.52, 1]}
                          style={[
                            styles.tile,
                            isWide && styles.tileWide,
                            { borderColor: itemAccent.border },
                          ]}
                        >
                          <View
                            pointerEvents="none"
                            style={[
                              styles.tileCorner,
                              {
                                borderColor: withAlpha(
                                  itemAccent.edgeBright,
                                  0.42,
                                ),
                              },
                            ]}
                          />

                          <View
                            style={[
                              styles.tileTop,
                              isWide && styles.tileTopWide,
                            ]}
                          >
                            <View
                              style={[
                                styles.tileIndex,
                                {
                                  backgroundColor: withAlpha(
                                    itemAccent.crestBottom,
                                    0.82,
                                  ),
                                  borderColor: itemAccent.edge,
                                },
                              ]}
                            >
                              <Text
                                style={[
                                  styles.tileIndexText,
                                  { color: itemAccent.title },
                                ]}
                                maxFontSizeMultiplier={1.1}
                              >
                                {item.index}*
                              </Text>
                            </View>

                            <View
                              style={[
                                styles.tileGlyphBadge,
                                {
                                  backgroundColor: itemAccent.crestTop,
                                  borderColor: itemAccent.border,
                                },
                              ]}
                            >
                              <View style={styles.tileGlyphBox}>
                                <TarotGlyph
                                  glyph={item.glyph}
                                  color={itemAccent.title}
                                  accent={itemAccent}
                                />
                              </View>
                            </View>
                          </View>

                          <View
                            style={[
                              styles.tileBottom,
                              isWide && styles.tileBottomWide,
                            ]}
                          >
                            <Text
                              style={[
                                styles.tileName,
                                { color: itemAccent.title },
                              ]}
                              numberOfLines={2}
                              maxFontSizeMultiplier={1.1}
                            >
                              {item.name}
                            </Text>
                            <View style={styles.tileMetaRow}>
                              <Text style={styles.tileMeta}>
                                {item.cards.length} cartas
                              </Text>
                              <ChevronRight color={itemAccent.titleSoft} />
                            </View>
                          </View>
                        </LinearGradient>
                      </Pressable>
                    );
                  })}
                </View>

                <Text style={styles.footnote}>
                  Los Arcanos Mayores van del 0 al XXI. Cada palo menor tiene 14
                  cartas.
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
  hero: {
    alignItems: 'center',
    paddingTop: 10,
    paddingBottom: 18,
  },
  listHero: {
    alignItems: 'center',
    paddingTop: 2,
    paddingBottom: 14,
  },
  heroEyebrowRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  heroEyebrow: {
    fontFamily: fonts.label,
    fontSize: 8.6,
    letterSpacing: 2.5,
  },
  heroTitle: {
    fontFamily: fonts.display,
    fontSize: 44,
    lineHeight: 48,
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
    marginTop: 7,
    paddingHorizontal: 10,
  },
  heroGlyphBadge: {
    width: 64,
    height: 64,
    borderRadius: 20,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    shadowOpacity: 0.38,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 7,
  },
  heroGlyphBox: {
    width: 36,
    height: 36,
  },
  heroMeta: {
    fontFamily: fonts.label,
    fontSize: 9.2,
    letterSpacing: 2.2,
    marginTop: 2,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  tileShadow: {
    borderRadius: 19,
    backgroundColor: '#0A0E0B',
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 7,
  },
  tilePressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  tile: {
    height: 134,
    borderRadius: 19,
    borderWidth: 1.3,
    overflow: 'hidden',
    paddingHorizontal: 12,
    paddingTop: 11,
    paddingBottom: 11,
    justifyContent: 'space-between',
  },
  tileWide: {
    height: 96,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 10,
  },
  tileCorner: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 13,
    height: 13,
    borderTopWidth: 1.2,
    borderRightWidth: 1.2,
    borderTopRightRadius: 5,
  },
  tileTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  tileTopWide: {
    justifyContent: 'flex-start',
    gap: 8,
  },
  tileIndex: {
    minWidth: 34,
    height: 27,
    borderRadius: 9,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  tileIndexText: {
    fontFamily: fonts.number,
    fontSize: 13,
    lineHeight: 18,
    includeFontPadding: false,
  },
  tileGlyphBadge: {
    width: 45,
    height: 45,
    borderRadius: 23,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileGlyphBox: {
    width: 27,
    height: 27,
  },
  tileBottom: {
    gap: 4,
  },
  tileBottomWide: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  tileName: {
    fontFamily: fonts.display,
    fontSize: 25,
    lineHeight: 27,
    letterSpacing: 0.6,
    textShadowColor: 'rgba(0, 0, 0, 0.7)',
    textShadowOffset: { width: 0, height: 1.5 },
    textShadowRadius: 1.5,
    flexShrink: 1,
  },
  tileMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  tileMeta: {
    fontFamily: fonts.labelSoft,
    fontSize: 8.4,
    letterSpacing: 1.3,
    color: '#C7BCA6',
  },
  footnote: {
    fontFamily: fonts.body,
    fontSize: 9.6,
    lineHeight: 14.5,
    color: '#9E9380',
    textAlign: 'center',
    marginTop: 5,
    paddingHorizontal: 10,
  },
  cardsList: {
    gap: 8,
  },
  cardRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  cardMark: {
    width: 46,
    height: 46,
    borderRadius: 13,
    borderWidth: 1.2,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  cardMarkLong: {
    paddingHorizontal: 1,
  },
  cardMarkRank: {
    height: 56,
    paddingTop: 3,
    paddingBottom: 4,
    justifyContent: 'center',
    gap: 1,
  },
  cardRankIcon: {
    width: 18,
    height: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardMarkText: {
    fontFamily: fonts.label,
    letterSpacing: 0.2,
    textAlign: 'center',
    includeFontPadding: false,
  },
  cardBody: {
    flex: 1,
    minWidth: 0,
  },
  cardName: {
    fontFamily: fonts.label,
    fontSize: 12.4,
    lineHeight: 16,
    letterSpacing: 0.55,
    textShadowColor: 'rgba(0, 0, 0, 0.65)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
  cardEffect: {
    fontFamily: fonts.body,
    fontSize: 12,
    lineHeight: 18.6,
    letterSpacing: 0.12,
    color: '#DCD1BB',
    marginTop: 2,
  },
  bottomWrap: {
    marginTop: 15,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#F7E3AE',
    overflow: 'hidden',
  },
  bottomButton: {
    height: 47,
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
