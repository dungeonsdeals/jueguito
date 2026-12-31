import React, { useEffect, useRef } from 'react';
import { Animated, Platform, StyleSheet, View } from 'react-native';
import Svg, {
  Circle,
  Defs,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';

import type { CardSize } from '../types';

interface TorchProps {
  /** Prefijo único para los gradientes SVG (evita ids duplicados). */
  idPrefix: string;
  size?: CardSize;
}

const TORCH_SIZES: Record<CardSize, { width: number; height: number; glow: number }> = {
  regular: { width: 52, height: 100, glow: 168 },
  compact: { width: 40, height: 76, glow: 138 },
  tiny: { width: 34, height: 64, glow: 118 },
};

/**
 * Antorcha de pared con llama y resplandor cálido que respira suavemente.
 * Acompaña al título sin robar protagonismo a los contadores.
 */
export function Torch({ idPrefix, size = 'regular' }: TorchProps) {
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const useNativeDriver = Platform.OS !== 'web';
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1,
          duration: 1100,
          useNativeDriver,
        }),
        Animated.timing(pulse, {
          toValue: 0,
          duration: 1300,
          useNativeDriver,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [pulse]);

  const glowOpacity = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.68, 1],
  });
  const glowScale = pulse.interpolate({
    inputRange: [0, 1],
    outputRange: [0.94, 1.07],
  });

  const { width, height, glow: glowSize } = TORCH_SIZES[size];
  const glowLeft = width / 2 - glowSize / 2;
  const glowTop = height / 3.2 - glowSize / 2;

  return (
    <View
      style={[styles.wrap, { width, height }]}
      pointerEvents="none"
      accessible={false}
      importantForAccessibility="no-hide-descendants"
    >
      <Animated.View
        style={[
          styles.glow,
          {
            width: glowSize,
            height: glowSize,
            left: glowLeft,
            top: glowTop,
            opacity: glowOpacity,
            transform: [{ scale: glowScale }],
          },
        ]}
      >
        <Svg width={glowSize} height={glowSize} viewBox="0 0 160 160">
          <Defs>
            <RadialGradient id={`${idPrefix}-glow`} cx="50%" cy="50%" r="50%">
              <Stop offset="0" stopColor="#FFB347" stopOpacity="0.5" />
              <Stop offset="0.45" stopColor="#FF8A2A" stopOpacity="0.17" />
              <Stop offset="1" stopColor="#FF8A2A" stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Circle cx="80" cy="80" r="80" fill={`url(#${idPrefix}-glow)`} />
        </Svg>
      </Animated.View>

      <Svg width={width} height={height} viewBox="0 0 80 150">
        <Defs>
          <LinearGradient id={`${idPrefix}-flame`} x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#FFF3B0" />
            <Stop offset="0.4" stopColor="#FFC64F" />
            <Stop offset="0.76" stopColor="#F07B24" />
            <Stop offset="1" stopColor="#B73916" />
          </LinearGradient>
          <LinearGradient id={`${idPrefix}-metal`} x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor="#F6DD9A" />
            <Stop offset="0.45" stopColor="#C2914A" />
            <Stop offset="1" stopColor="#6B451F" />
          </LinearGradient>
          <LinearGradient id={`${idPrefix}-wood`} x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0" stopColor="#6A4528" />
            <Stop offset="0.5" stopColor="#2A1A0D" />
            <Stop offset="1" stopColor="#4A2F1A" />
          </LinearGradient>
        </Defs>

        {/* Soporte de hierro en la pared */}
        <Path
          d="M22 104 H58 Q62 104 62 109 V119 H18 V109 Q18 104 22 104 Z"
          fill="#2B2C27"
          stroke="#0A0B09"
          strokeWidth="1.6"
        />
        <Circle cx="23" cy="113.5" r="1.7" fill="#B58B47" />
        <Circle cx="57" cy="113.5" r="1.7" fill="#B58B47" />

        {/* Mango de madera */}
        <Path
          d="M35 68 L45 68 L47 108 Q40 112 33 108 Z"
          fill={`url(#${idPrefix}-wood)`}
          stroke="#1B1009"
          strokeWidth="1.6"
        />
        <Rect
          x="34.4"
          y="84"
          width="11.2"
          height="4"
          rx="1.5"
          fill={`url(#${idPrefix}-metal)`}
        />
        <Rect
          x="33.4"
          y="98"
          width="13.2"
          height="4"
          rx="1.5"
          fill={`url(#${idPrefix}-metal)`}
        />

        {/* Brasero */}
        <Path
          d="M24 66 Q40 80 56 66 L52 78 Q40 86 28 78 Z"
          fill={`url(#${idPrefix}-metal)`}
          stroke="#2A180A"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />

        {/* Llama exterior e interior */}
        <Path
          d="M40 68 C28 66 25 55 31 45 C33 52 38 52 37 41 C36 33 39 26 42 16 C44 27 54 34 54 46 C56 43 57 40 57 36 C62 46 60 60 51 66 C48 69 44 69 40 68 Z"
          fill={`url(#${idPrefix}-flame)`}
          stroke="#7A2C10"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <Path
          d="M40 65 C33 63 33 54 38 46 C38 52 43 52 43 46 C48 52 49 60 45 64 C43 66 42 66 40 65 Z"
          fill="#FFF0B5"
          fillOpacity="0.95"
        />

        {/* Chispas */}
        <Circle cx="26" cy="29" r="1.7" fill="#FFC64F" fillOpacity="0.85" />
        <Circle cx="56" cy="22" r="1.2" fill="#FFB347" fillOpacity="0.7" />
        <Circle cx="48" cy="12" r="1.1" fill="#FFD778" fillOpacity="0.75" />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  glow: {
    position: 'absolute',
  },
});
