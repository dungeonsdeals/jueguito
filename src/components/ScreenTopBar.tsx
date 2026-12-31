import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

import { colors, fonts } from '../theme';

interface ScreenTopBarProps {
  onBack: () => void;
  backLabel: string;
  backAccessibilityLabel: string;
  backTestID: string;
}

function Diamond({ size = 5, color }: { size?: number; color: string }) {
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

/** Barra superior de las pantallas secundarias: volver + marca central. */
export function ScreenTopBar({
  onBack,
  backLabel,
  backAccessibilityLabel,
  backTestID,
}: ScreenTopBarProps) {
  return (
    <View style={styles.topBar}>
      <Pressable
        onPress={onBack}
        accessibilityRole="button"
        accessibilityLabel={backAccessibilityLabel}
        testID={backTestID}
        hitSlop={8}
        style={({ pressed }) => [
          styles.backButton,
          pressed && styles.pressed,
        ]}
      >
        <BackArrow color={colors.goldBright} />
        <Text style={styles.backText} numberOfLines={1}>
          {backLabel}
        </Text>
      </Pressable>

      <View style={styles.topBrand}>
        <Diamond color={colors.goldDeep} />
        <Text style={styles.topBrandText} numberOfLines={1}>
          DUNGEON DEALS
        </Text>
        <Diamond color={colors.goldDeep} />
      </View>

      <View style={styles.topSpacer} />
    </View>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
    minHeight: 34,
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
    fontSize: 9.2,
    letterSpacing: 1.5,
    color: colors.goldBright,
  },
  pressed: {
    opacity: 0.8,
    transform: [{ scale: 0.97 }],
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
});
