import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Svg, {
  Circle,
  Defs,
  G,
  LinearGradient as SvgLinearGradient,
  Path,
  RadialGradient,
  Stop,
} from 'react-native-svg';

import { MAX_COUNTER, MIN_COUNTER } from '../counters';
import { fonts } from '../theme';
import type { CardSize, CounterConfig } from '../types';

const SHIELD_PATH =
  'M50 2 C62 7 74 9 89 10 L91 53 C91 75 73 92 50 104 C27 92 9 75 9 53 L11 10 C26 9 38 7 50 2 Z';
const INNER_SHIELD_PATH =
  'M50 10 C60 14 70 16 84 17 L86 53 C86 71 71 86 50 96 C29 86 14 71 14 53 L16 17 C30 16 40 14 50 10 Z';
const ARROW_PATH = 'M18 29.5 H34 V21 L50 32 L34 43 V34.5 H18 Z';

interface SizeConfig {
  arrow: number;
  crestW: number;
  crestH: number;
  number: number;
  headerH: number;
  headerPadH: number;
  title: number;
  spacing: number;
  chevron: number;
  diamond: number;
  rivet: number;
  bodyPadH: number;
  bodyPadTop: number;
  pipsMb: number;
  pipsMh: number;
  pipsGap: number;
}

const SIZES: Record<CardSize, SizeConfig> = {
  regular: {
    arrow: 52,
    crestW: 92,
    crestH: 100,
    number: 44,
    headerH: 35,
    headerPadH: 16,
    title: 16.5,
    spacing: 3.4,
    chevron: 10,
    diamond: 8,
    rivet: 4.5,
    bodyPadH: 16,
    bodyPadTop: 4,
    pipsMb: 10,
    pipsMh: 18,
    pipsGap: 3,
  },
  compact: {
    arrow: 46,
    crestW: 80,
    crestH: 87,
    number: 39,
    headerH: 30,
    headerPadH: 13,
    title: 14.6,
    spacing: 2.8,
    chevron: 9,
    diamond: 7,
    rivet: 4,
    bodyPadH: 13,
    bodyPadTop: 3,
    pipsMb: 8,
    pipsMh: 15,
    pipsGap: 2.5,
  },
  tiny: {
    arrow: 40,
    crestW: 68,
    crestH: 74,
    number: 33,
    headerH: 27,
    headerPadH: 11,
    title: 12.6,
    spacing: 2.2,
    chevron: 8,
    diamond: 6,
    rivet: 3.5,
    bodyPadH: 11,
    bodyPadTop: 3,
    pipsMb: 6,
    pipsMh: 12,
    pipsGap: 2,
  },
};

/** Reduce el título de la barra según su longitud para que quepa en una línea. */
function titleFactor(length: number): number {
  if (length <= 11) return 1;
  if (length <= 16) return 0.86;
  if (length <= 19) return 0.76;
  return 0.6;
}

interface CounterCardProps {
  config: CounterConfig;
  value: number;
  onChange: (nextValue: number) => void;
  size?: CardSize;
  /** Título visible; si se omite se usa el de la configuración. */
  title?: string;
  /** Convierte el título en un botón desplegable. */
  onTitlePress?: () => void;
  titleOpen?: boolean;
  titleAccessibilityLabel?: string;
}

interface ArrowButtonProps {
  direction: 'left' | 'right';
  accent: CounterConfig['accent'];
  idPrefix: string;
  disabled: boolean;
  onPress: () => void;
  accessibilityLabel: string;
  testID: string;
  size: number;
}

function ArrowButton({
  direction,
  accent,
  idPrefix,
  disabled,
  onPress,
  accessibilityLabel,
  testID,
  size,
}: ArrowButtonProps) {
  const rimId = `${idPrefix}-rim`;
  const faceId = `${idPrefix}-face`;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
      testID={testID}
      hitSlop={6}
      android_ripple={{
        color: 'rgba(231, 191, 106, 0.22)',
        borderless: true,
        radius: 32,
      }}
      style={({ pressed }) => [
        styles.arrowButton,
        { width: size, height: size },
        pressed && !disabled && styles.arrowPressed,
        disabled && styles.arrowDisabled,
      ]}
    >
      <Svg width={size} height={size} viewBox="0 0 64 64">
        <Defs>
          <SvgLinearGradient id={rimId} x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#FAE8B8" />
            <Stop offset="0.3" stopColor="#D2A65C" />
            <Stop offset="0.66" stopColor="#8C612E" />
            <Stop offset="1" stopColor="#D9B168" />
          </SvgLinearGradient>
          <RadialGradient id={faceId} cx="50%" cy="32%" r="72%">
            <Stop offset="0" stopColor={accent.crestTop} />
            <Stop offset="0.6" stopColor="#171E18" />
            <Stop offset="1" stopColor="#070A08" />
          </RadialGradient>
        </Defs>

        {/* Sombra inferior para dar relieve */}
        <Circle cx="32" cy="34" r="27" fill="#000000" fillOpacity="0.5" />
        <Circle
          cx="32"
          cy="32"
          r="27"
          fill={`url(#${faceId})`}
          stroke={`url(#${rimId})`}
          strokeWidth="3"
        />
        <Circle
          cx="32"
          cy="32"
          r="21.5"
          fill="none"
          stroke={accent.titleSoft}
          strokeOpacity="0.5"
          strokeWidth="1.2"
        />

        {/* Remaches del aro */}
        <Circle cx="32" cy="7.8" r="1.4" fill={accent.edgeBright} />
        <Circle cx="32" cy="56.2" r="1.4" fill={accent.edgeBright} />
        <Circle cx="7.8" cy="32" r="1.4" fill={accent.edgeBright} />
        <Circle cx="56.2" cy="32" r="1.4" fill={accent.edgeBright} />

        <G
          transform={
            direction === 'left' ? 'translate(64, 0) scale(-1, 1)' : undefined
          }
        >
          <Path
            d={ARROW_PATH}
            fill={accent.title}
            stroke="#2A180A"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <Path
            d="M21.5 31.7 H35"
            fill="none"
            stroke="#FFF4D2"
            strokeOpacity="0.55"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </G>
      </Svg>
    </Pressable>
  );
}

/**
 * Una barra-contador: placa con el título, flechas a izquierda y derecha,
 * número central sobre un escudo y barra de 20 marcas.
 */
export function CounterCard({
  config,
  value,
  onChange,
  size = 'regular',
  title,
  onTitlePress,
  titleOpen = false,
  titleAccessibilityLabel,
}: CounterCardProps) {
  const { accent, key } = config;
  const cfg = SIZES[size];
  const displayTitle = title ?? config.title;
  const scale = useRef(new Animated.Value(1)).current;
  const slide = useRef(new Animated.Value(0)).current;
  const previousValue = useRef(value);

  useEffect(() => {
    if (previousValue.current === value) return;
    const direction = value > previousValue.current ? 1 : -1;
    previousValue.current = value;

    scale.setValue(0.84);
    slide.setValue(direction * 9);

    const useNativeDriver = Platform.OS !== 'web';
    Animated.parallel([
      Animated.spring(scale, {
        toValue: 1,
        speed: 19,
        bounciness: 10,
        useNativeDriver,
      }),
      Animated.spring(slide, {
        toValue: 0,
        speed: 22,
        bounciness: 6,
        useNativeDriver,
      }),
    ]).start();
  }, [value, scale, slide]);

  const canDecrease = value > MIN_COUNTER;
  const canIncrease = value < MAX_COUNTER;
  const factor = titleFactor(displayTitle.length);
  const titleSize = Math.round(cfg.title * factor * 10) / 10;
  const titleSpacing = Math.round(cfg.spacing * factor * 100) / 100;
  const titleLineHeight = Math.round(titleSize + 3);
  const radius = size === 'regular' ? 21 : size === 'compact' ? 18 : 15;

  const titleText = displayTitle.toUpperCase();

  return (
    <View
      style={[
        styles.shadow,
        size === 'compact' && styles.shadowCompact,
        size === 'tiny' && styles.shadowTiny,
        { borderRadius: radius },
      ]}
    >
      <View
        style={[
          styles.frame,
          { borderColor: accent.border, borderRadius: radius },
        ]}
      >
        <LinearGradient
          colors={['#1B241D', '#121914', '#0C110E']}
          locations={[0, 0.5, 1]}
          style={StyleSheet.absoluteFill}
        />

        {/* Placa superior con el título de la barra */}
        <LinearGradient
          colors={[accent.bannerTop, accent.bannerBottom]}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={[
            styles.header,
            {
              height: cfg.headerH,
              paddingHorizontal: cfg.headerPadH,
              borderBottomColor: accent.border,
            },
          ]}
        >
          <View style={styles.headerSide}>
            <View
              style={[
                styles.rivet,
                {
                  width: cfg.rivet,
                  height: cfg.rivet,
                  borderRadius: cfg.rivet / 2 + 0.5,
                  backgroundColor: accent.edgeBright,
                },
              ]}
            />
            <Diamond size={cfg.diamond} color={accent.titleSoft} />
          </View>

          {onTitlePress ? (
            <Pressable
              onPress={onTitlePress}
              accessibilityRole="button"
              accessibilityLabel={
                titleAccessibilityLabel ?? `Elegir propiedad de ${displayTitle}`
              }
              accessibilityState={{ expanded: titleOpen }}
              testID="property-menu-button"
              hitSlop={8}
              style={({ pressed }) => [
                styles.titleButton,
                pressed && styles.titleButtonPressed,
              ]}
            >
              <Text
                style={[
                  styles.title,
                  styles.titleButtonText,
                  {
                    color: accent.title,
                    fontSize: titleSize,
                    letterSpacing: titleSpacing,
                    lineHeight: titleLineHeight,
                  },
                ]}
                testID="property-bar-title"
                maxFontSizeMultiplier={1.15}
                numberOfLines={1}
              >
                {titleText}
              </Text>
              <View
                style={[
                  styles.chevron,
                  titleOpen && styles.chevronOpen,
                ]}
              >
                <ChevronDown size={cfg.chevron} color={accent.title} />
              </View>
            </Pressable>
          ) : (
            <Text
              style={[
                styles.title,
                styles.titlePlain,
                {
                  color: accent.title,
                  fontSize: titleSize,
                  letterSpacing: titleSpacing,
                  lineHeight: titleLineHeight,
                },
              ]}
              maxFontSizeMultiplier={1.25}
              numberOfLines={1}
            >
              {titleText}
            </Text>
          )}

          <View style={styles.headerSide}>
            <Diamond size={cfg.diamond} color={accent.titleSoft} />
            <View
              style={[
                styles.rivet,
                {
                  width: cfg.rivet,
                  height: cfg.rivet,
                  borderRadius: cfg.rivet / 2 + 0.5,
                  backgroundColor: accent.edgeBright,
                },
              ]}
            />
          </View>
        </LinearGradient>

        {/* Flecha izquierda · escudo con el número · flecha derecha */}
        <View
          style={[
            styles.body,
            {
              paddingHorizontal: cfg.bodyPadH,
              paddingTop: cfg.bodyPadTop,
            },
          ]}
        >
          <ArrowButton
            direction="left"
            accent={accent}
            idPrefix={`${key}-left`}
            disabled={!canDecrease}
            onPress={() => onChange(value - 1)}
            accessibilityLabel={`Restar 1 a ${displayTitle}`}
            testID={`counter-${key}-dec`}
            size={cfg.arrow}
          />

          <Animated.View
            style={[
              styles.crestWrap,
              {
                width: cfg.crestW,
                height: cfg.crestH,
                transform: [{ translateX: slide }, { scale }],
              },
            ]}
          >
            <Svg
              width={cfg.crestW}
              height={cfg.crestH}
              viewBox="0 0 100 108"
            >
              <Defs>
                <SvgLinearGradient
                  id={`${key}-crest-rim`}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <Stop offset="0" stopColor="#FBE9B8" />
                  <Stop offset="0.28" stopColor="#D8AD60" />
                  <Stop offset="0.6" stopColor="#9B6D36" />
                  <Stop offset="0.83" stopColor="#E4BD73" />
                  <Stop offset="1" stopColor="#775022" />
                </SvgLinearGradient>
                <SvgLinearGradient
                  id={`${key}-crest-field`}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <Stop offset="0" stopColor={accent.crestTop} />
                  <Stop offset="1" stopColor={accent.crestBottom} />
                </SvgLinearGradient>
                <RadialGradient
                  id={`${key}-crest-shine`}
                  cx="50%"
                  cy="38%"
                  r="58%"
                >
                  <Stop offset="0" stopColor={accent.glow} stopOpacity="0.38" />
                  <Stop offset="1" stopColor={accent.glow} stopOpacity="0" />
                </RadialGradient>
              </Defs>

              <Path
                d={SHIELD_PATH}
                transform="translate(0, 2.6)"
                fill="#000000"
                fillOpacity="0.5"
              />
              <Path
                d={SHIELD_PATH}
                fill={`url(#${key}-crest-rim)`}
                stroke="#2C1B0C"
                strokeWidth="1.6"
              />
              <Path
                d={INNER_SHIELD_PATH}
                fill={`url(#${key}-crest-field)`}
                stroke="#3F2A12"
                strokeWidth="1.2"
              />
              <Path
                d={INNER_SHIELD_PATH}
                fill={`url(#${key}-crest-shine)`}
              />

              {/* Gema superior y remaches laterales */}
              <Path
                d="M50 15.5 L54.6 21 L50 26.5 L45.4 21 Z"
                fill={accent.title}
                stroke="#3A240E"
                strokeWidth="1"
              />
              <Path
                d="M50 18 L52.2 21 L50 24 L47.8 21 Z"
                fill={accent.crestBottom}
                fillOpacity="0.35"
              />
              <Circle
                cx="22"
                cy="37"
                r="1.35"
                fill="#EBCB88"
                fillOpacity="0.75"
              />
              <Circle
                cx="78"
                cy="37"
                r="1.35"
                fill="#EBCB88"
                fillOpacity="0.75"
              />
            </Svg>

            <View
              style={[
                styles.numberWrap,
                { paddingTop: Math.round(cfg.crestH * 0.09) },
              ]}
              pointerEvents="none"
            >
              <Text
                style={[
                  styles.number,
                  {
                    color: accent.title,
                    fontSize: cfg.number,
                    lineHeight: cfg.number + 6,
                  },
                ]}
                testID={`counter-${key}-value`}
                accessibilityLabel={`${displayTitle}: ${value}`}
                maxFontSizeMultiplier={1.15}
              >
                {value}
              </Text>
            </View>
          </Animated.View>

          <ArrowButton
            direction="right"
            accent={accent}
            idPrefix={`${key}-right`}
            disabled={!canIncrease}
            onPress={() => onChange(value + 1)}
            accessibilityLabel={`Sumar 1 a ${displayTitle}`}
            testID={`counter-${key}-inc`}
            size={cfg.arrow}
          />
        </View>

        {/* Veinte marcas: se encienden a medida que sube el contador */}
        <View
          style={[
            styles.pips,
            {
              gap: cfg.pipsGap,
              marginTop: 1,
              marginBottom: cfg.pipsMb,
              marginHorizontal: cfg.pipsMh,
            },
          ]}
          pointerEvents="none"
          accessible={false}
          importantForAccessibility="no-hide-descendants"
        >
          {Array.from({ length: MAX_COUNTER }, (_, index) => {
            const active = index < value;
            const current = index === value - 1;
            return (
              <View
                key={index}
                style={[
                  styles.pip,
                  active
                    ? {
                        backgroundColor: current ? accent.pipBright : accent.pip,
                        opacity: current ? 1 : 0.78,
                      }
                    : styles.pipIdle,
                  current && {
                    height: size === 'tiny' ? 4.5 : 5,
                    shadowColor: accent.glow,
                    shadowOpacity: 0.9,
                    shadowRadius: 4,
                    shadowOffset: { width: 0, height: 0 },
                  },
                ]}
              />
            );
          })}
        </View>
      </View>
    </View>
  );
}

function Diamond({ size, color }: { size: number; color: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 12 12">
      <Path d="M6 0.8 L11.2 6 L6 11.2 L0.8 6 Z" fill={color} />
    </Svg>
  );
}

function ChevronDown({ size, color }: { size: number; color: string }) {
  const height = Math.max(5, Math.round(size * 0.62));
  return (
    <Svg width={size} height={height} viewBox="0 0 12 8">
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

const styles = StyleSheet.create({
  shadow: {
    backgroundColor: '#0C110E',
    shadowColor: '#000000',
    shadowOpacity: 0.52,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 8 },
    elevation: 8,
  },
  shadowCompact: {
    shadowRadius: 9,
    shadowOffset: { width: 0, height: 5 },
    elevation: 6,
  },
  shadowTiny: {
    shadowOpacity: 0.42,
    shadowRadius: 7,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  frame: {
    borderWidth: 1.2,
    overflow: 'hidden',
  },
  header: {
    borderBottomWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerSide: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  rivet: {
    shadowColor: '#000000',
    shadowOpacity: 0.5,
    shadowRadius: 1,
    shadowOffset: { width: 0, height: 1 },
  },
  title: {
    fontFamily: fonts.label,
    textAlign: 'center',
    textTransform: 'uppercase',
    textShadowColor: 'rgba(0, 0, 0, 0.65)',
    textShadowOffset: { width: 0, height: 1.5 },
    textShadowRadius: 1.5,
  },
  titlePlain: {
    flex: 1,
    paddingTop: 1,
  },
  titleButton: {
    flex: 1,
    alignSelf: 'stretch',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    marginHorizontal: 4,
    marginVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.11)',
    backgroundColor: 'rgba(0, 0, 0, 0.24)',
  },
  titleButtonPressed: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  titleButtonText: {
    flexShrink: 1,
    paddingTop: 1,
  },
  chevron: {
    marginTop: 1,
  },
  chevronOpen: {
    transform: [{ rotate: '180deg' }],
  },
  body: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: 0,
  },
  arrowButton: {
    borderRadius: 999,
  },
  arrowPressed: {
    opacity: 0.86,
    transform: [{ scale: 0.92 }],
  },
  arrowDisabled: {
    opacity: 0.3,
  },
  crestWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  numberWrap: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  number: {
    fontFamily: fonts.number,
    textAlign: 'center',
    includeFontPadding: false,
    textShadowColor: 'rgba(0, 0, 0, 0.85)',
    textShadowOffset: { width: 0, height: 2.5 },
    textShadowRadius: 2.5,
  },
  pips: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 5,
  },
  pip: {
    flex: 1,
    height: 3,
    borderRadius: 2,
  },
  pipIdle: {
    backgroundColor: 'rgba(240, 232, 214, 0.12)',
  },
});
