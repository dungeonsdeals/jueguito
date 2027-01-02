import React from 'react';
import Svg, { Path } from 'react-native-svg';

/** Rombo decorativo usado en placas, separadores y ornamentos de todas las pantallas. */
export function Diamond({ size = 6, color }: { size?: number; color: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 12 12">
      <Path d="M6 0.8 L11.2 6 L6 11.2 L0.8 6 Z" fill={color} />
    </Svg>
  );
}
