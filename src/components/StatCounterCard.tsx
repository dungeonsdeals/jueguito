import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Platform,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

import { fonts, withAlpha } from '../theme';
import type {
  CardSize,
  CounterAccent,
  StatCounterConfig,
  StatGlyph,
} from '../types';
import { CounterArrowButton } from './CounterCard';

interface StatSizeConfig {
  radius: number;
  padH: number;
  padTop: number;
  padBottom: number;
  iconBadge: number;
  icon: number;
  label: number;
  arrow: number;
  value: number;
  pipsGap: number;
}

const SIZES: Record<CardSize, StatSizeConfig> = {
  regular: {
    radius: 15,
    padH: 6,
    padTop: 8,
    padBottom: 8,
    iconBadge: 28,
    icon: 19,
    label: 8.8,
    arrow: 34,
    value: 26,
    pipsGap: 1.6,
  },
  compact: {
    radius: 14,
    padH: 5,
    padTop: 7,
    padBottom: 7,
    iconBadge: 25,
    icon: 17,
    label: 8,
    arrow: 31,
    value: 24,
    pipsGap: 1.5,
  },
  tiny: {
    radius: 12,
    padH: 4,
    padTop: 6,
    padBottom: 6,
    iconBadge: 22,
    icon: 15,
    label: 7.2,
    arrow: 28,
    value: 21,
    pipsGap: 1.3,
  },
};

function Glyph({
  glyph,
  color,
  accent,
}: {
  glyph: StatGlyph;
  color: string;
  accent: CounterAccent;
}) {
  if (glyph === 'sword') {
    return (
      <Svg width="100%" height="100%" viewBox="0 0 24 24">
        <Path
          d="M12 1.8 L15.1 4.9 L13.4 13.6 H10.6 L8.9 4.9 Z"
          fill={color}
          stroke="#22130A"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        <Path
          d="M12 4.4 V12.4"
          fill="none"
          stroke="#22130A"
          strokeOpacity="0.45"
          strokeWidth="0.8"
          strokeLinecap="round"
        />
        <Path
          d="M6.6 13.8 H17.4 L16.4 16 H7.6 Z"
          fill={accent.edgeBright}
          stroke="#22130A"
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
        <Path
          d="M11.1 16 H12.9 V20 H11.1 Z"
          fill={color}
          stroke="#22130A"
          strokeWidth="0.7"
        />
        <Circle
          cx="12"
          cy="21"
          r="1.7"
          fill={accent.edgeBright}
          stroke="#22130A"
          strokeWidth="0.8"
        />
      </Svg>
    );
  }

  if (glyph === 'shield') {
    return (
      <Svg width="100%" height="100%" viewBox="0 0 24 24">
        <Path
          d="M12 2.1 L20 5.1 V11.4 C20 16.2 16.7 19.9 12 22 C7.3 19.9 4 16.2 4 11.4 V5.1 Z"
          fill={color}
          stroke="#0E1318"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        <Path
          d="M12 4.7 L17.5 6.7 V11.4 C17.5 15 15.2 17.8 12 19.4 C8.8 17.8 6.5 15 6.5 11.4 V6.7 Z"
          fill="none"
          stroke="#0E1318"
          strokeOpacity="0.5"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        <Path
          d="M12 7.2 L14.8 11.6 L12 16 L9.2 11.6 Z"
          fill={accent.edgeBright}
          fillOpacity="0.85"
        />
      </Svg>
    );
  }

  // Movimiento: silueta corriendo hacia la derecha con líneas de velocidad.
  return (
    <Svg width="100%" height="100%" viewBox="0 0 24 24">
      <Path
        d="M1.8 9.4 H5.2 M0.8 12.4 H4.4"
        fill="none"
        stroke={accent.edgeBright}
        strokeOpacity="0.7"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <Circle cx="16.3" cy="4.1" r="2.45" fill={color} />
      <Path
        d="M15.1 7.4 L11.5 12.3"
        fill="none"
        stroke={color}
        strokeWidth="2.7"
        strokeLinecap="round"
      />
      <Path
        d="M14.7 8.2 L18.1 9.9 L20.4 12.2"
        fill="none"
        stroke={color}
        strokeWidth="2.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M14.3 8.1 L10.9 8.2 L8.4 10.4"
        fill="none"
        stroke={color}
        strokeWidth="2.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M11.8 12.4 L15.0 13.7 L16.7 17.5 L19.2 18.3"
        fill="none"
        stroke={color}
        strokeWidth="2.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Path
        d="M11.3 12.4 L8.3 15.3 L4.7 15.1"
        fill="none"
        stroke={color}
        strokeWidth="2.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}

interface StatCounterCardProps {
  config: StatCounterConfig;
  value: number;
  onChange: (nextValue: number) => void;
  size?: CardSize;
}

/**
 * Barra de modificador con icono (espada, escudo o silueta corriendo). Su
 * rango es de −8 a 8 y comparte el aspecto medieval de las barras grandes.
 */
export function StatCounterCard({
  config,
  value,
  onChange,
  size = 'regular',
}: StatCounterCardProps) {
  const { key, accent, glyph } = config;
  const cfg = SIZES[size];
  const scale = useRef(new Animated.Value(1)).current;
  const previousValue = useRef(value);

  useEffect(() => {
    if (previousValue.current === value) return;
    previousValue.current = value;
    scale.setValue(0.8);
    Animated.spring(scale, {
      toValue: 1,
      speed: 20,
      bounciness: 10,
      useNativeDriver: Platform.OS !== 'web',
    }).start();
  }, [value, scale]);

  const canDecrease = value > config.min;
  const canIncrease = value < config.max;
  const normalizedValue = value - config.min;
  const pipCount = config.max - config.min + 1;

  return (
    <View
      style={[
        styles.shadow,
        size === 'compact' && styles.shadowCompact,
        size === 'tiny' && styles.shadowTiny,
        { borderRadius: cfg.radius },
      ]}
    >
      <View
        style={[
          styles.frame,
          { borderColor: accent.border, borderRadius: cfg.radius },
        ]}
        testID={`stat-${key}`}
      >
        <LinearGradient
          colors={['#1B241D', '#121914', '#0C110E']}
          locations={[0, 0.5, 1]}
          style={StyleSheet.absoluteFill}
        />
        {/* Filete superior con el color del contador para darle más presencia */}
        <LinearGradient
          colors={[accent.pipBright, accent.pip, withAlpha(accent.pip, 0.12)]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={styles.topAccent}
          pointerEvents="none"
        />

        <View
          style={{
            paddingHorizontal: cfg.padH,
            paddingTop: cfg.padTop,
            paddingBottom: cfg.padBottom,
          }}
        >
          <View style={styles.topRow}>
            <View
              style={[
                styles.iconBadge,
                {
                  width: cfg.iconBadge,
                  height: cfg.iconBadge,
                  borderRadius: cfg.iconBadge / 2,
                  backgroundColor: accent.crestTop,
                  borderColor: accent.border,
                },
              ]}
            >
              <View style={{ width: cfg.icon, height: cfg.icon }}>
                <Glyph glyph={glyph} color={accent.title} accent={accent} />
              </View>
            </View>
            <Text
              style={[
                styles.label,
                { color: accent.title, fontSize: cfg.label },
              ]}
              numberOfLines={1}
              maxFontSizeMultiplier={1.1}
            >
              {config.title.toUpperCase()}
            </Text>
          </View>

          <View style={styles.controlsRow}>
            <CounterArrowButton
              direction="left"
              accent={accent}
              idPrefix={`stat-${key}-left`}
              disabled={!canDecrease}
              onPress={() => onChange(value - 1)}
              accessibilityLabel={`Restar 1 a ${config.title}`}
              testID={`stat-${key}-dec`}
              size={cfg.arrow}
            />

            <Animated.View
              style={[styles.valueWrap, { transform: [{ scale }] }]}
            >
              <Text
                style={[
                  styles.value,
                  {
                    color: accent.title,
                    fontSize: cfg.value,
                    lineHeight: Math.round(cfg.value + 5),
                  },
                ]}
                testID={`stat-${key}-value`}
                accessibilityLabel={`${config.title}: ${value}`}
                maxFontSizeMultiplier={1.15}
              >
                {value}
              </Text>
            </Animated.View>

            <CounterArrowButton
              direction="right"
              accent={accent}
              idPrefix={`stat-${key}-right`}
              disabled={!canIncrease}
              onPress={() => onChange(value + 1)}
              accessibilityLabel={`Sumar 1 a ${config.title}`}
              testID={`stat-${key}-inc`}
              size={cfg.arrow}
            />
          </View>

          <View
            style={[styles.pips, { gap: cfg.pipsGap }]}
            pointerEvents="none"
            accessible={false}
            importantForAccessibility="no-hide-descendants"
          >
            {Array.from({ length: pipCount }, (_, index) => {
              const active = index <= normalizedValue;
              const current = index === normalizedValue;
              return (
                <View
                  key={index}
                  style={[
                    styles.pip,
                    active
                      ? {
                          backgroundColor: current
                            ? accent.pipBright
                            : accent.pip,
                          opacity: current ? 1 : 0.74,
                        }
                      : styles.pipIdle,
                    current && {
                      shadowColor: accent.glow,
                      shadowOpacity: 0.9,
                      shadowRadius: 3,
                      shadowOffset: { width: 0, height: 0 },
                    },
                  ]}
                />
              );
            })}
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shadow: {
    flex: 1,
    backgroundColor: '#0C110E',
    shadowColor: '#000000',
    shadowOpacity: 0.5,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 5 },
    elevation: 6,
  },
  shadowCompact: {
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  shadowTiny: {
    shadowOpacity: 0.42,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  frame: {
    borderWidth: 1.4,
    overflow: 'hidden',
  },
  topAccent: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 3,
    opacity: 0.92,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  iconBadge: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.2,
  },
  label: {
    fontFamily: 'Cinzel_700Bold',
    letterSpacing: 0.9,
    textShadowColor: 'rgba(0, 0, 0, 0.7)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 1,
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  valueWrap: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  value: {
    fontFamily: fonts.number,
    textAlign: 'center',
    includeFontPadding: false,
    textShadowColor: 'rgba(0, 0, 0, 0.85)',
    textShadowOffset: { width: 0, height: 1.5 },
    textShadowRadius: 1.5,
  },
  pips: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 5,
    marginTop: 4,
    marginHorizontal: 1,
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
