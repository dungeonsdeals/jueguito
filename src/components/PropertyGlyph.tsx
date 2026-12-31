import React from 'react';
import Svg, { Circle, G, Path } from 'react-native-svg';

import type { PropertyGlyphName } from '../properties';

interface PropertyGlyphProps {
  name: PropertyGlyphName;
  size?: number;
  color?: string;
  strokeWidth?: number;
}

/**
 * Iconos heráldicos sencillos (24 × 24) para identificar cada propiedad en el
 * menú desplegable y en la pantalla de descripción.
 */
export function PropertyGlyph({
  name,
  size = 24,
  color = '#F8E2A6',
  strokeWidth = 1.7,
}: PropertyGlyphProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <G
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {name === 'cemetery' && (
          <>
            <Path d="M6.5 20.5 V10.6 C6.5 7.6 8.9 5.2 12 5.2 C15.1 5.2 17.5 7.6 17.5 10.6 V20.5 Z" />
            <Path d="M4 20.5 H20" />
            <Path d="M12 8.4 V15.2 M9.6 10.8 H14.4" />
          </>
        )}

        {name === 'fountain' && (
          <>
            <Path d="M4.6 13.6 H19.4 L18.2 17.4 C18 18.1 17.3 18.6 16.6 18.6 H7.4 C6.7 18.6 6 18.1 5.8 17.4 Z" />
            <Path d="M8.6 21 H15.4" />
            <Path d="M9.4 18.6 L10.6 21 M14.6 18.6 L13.4 21" />
            <Path d="M12 13.6 V11.2 C12 8.8 9.2 8.2 8.5 10.4" />
            <Path d="M12 11.2 C12 8.8 14.8 8.2 15.5 10.4" />
            <Path
              d="M12 3.4 C10.8 4.9 11.2 6.2 12 6.8 C12.8 6.2 13.2 4.9 12 3.4 Z"
              fill={color}
              stroke="none"
            />
          </>
        )}

        {name === 'farm' && (
          <>
            <Path d="M12 21 V8.2" />
            <Path d="M12 19.6 C9.7 19.6 8.2 18.2 7.9 16.4 C10.3 16.5 11.6 17.8 12 19.6 Z" />
            <Path d="M12 19.6 C14.3 19.6 15.8 18.2 16.1 16.4 C13.7 16.5 12.4 17.8 12 19.6 Z" />
            <Path d="M12 15.7 C9.7 15.7 8.2 14.3 7.9 12.5 C10.3 12.6 11.6 13.9 12 15.7 Z" />
            <Path d="M12 15.7 C14.3 15.7 15.8 14.3 16.1 12.5 C13.7 12.6 12.4 13.9 12 15.7 Z" />
            <Path d="M12 11.8 C10.2 10.8 10.2 7.8 12 5.2 C13.8 7.8 13.8 10.8 12 11.8 Z" />
          </>
        )}

        {name === 'mushrooms' && (
          <>
            <Path d="M4.2 12.2 C4.2 8.3 7.6 5.2 12 5.2 C16.4 5.2 19.8 8.3 19.8 12.2 C17.6 13.2 15 13.6 12 13.6 C9 13.6 6.4 13.2 4.2 12.2 Z" />
            <Path d="M9.4 13.4 V18.3 C9.4 19.7 10.5 20.8 12 20.8 C13.5 20.8 14.6 19.7 14.6 18.3 V13.4" />
            <Circle cx="9.3" cy="9.4" r="0.95" fill={color} stroke="none" />
            <Circle cx="14.3" cy="8.5" r="1.1" fill={color} stroke="none" />
            <Circle cx="12.2" cy="10.9" r="0.7" fill={color} stroke="none" />
          </>
        )}

        {name === 'crown' && (
          <>
            <Path d="M4.6 17.6 L3.2 8 L8 11.6 L12 5.2 L16 11.6 L20.8 8 L19.4 17.6 Z" />
            <Path d="M5.2 20.4 H18.8" />
            <Path
              d="M12 12.6 L13.5 14.3 L12 16 L10.5 14.3 Z"
              fill={color}
              stroke="none"
            />
            <Circle cx="3.4" cy="6.8" r="0.9" fill={color} stroke="none" />
            <Circle cx="20.6" cy="6.8" r="0.9" fill={color} stroke="none" />
            <Circle cx="12" cy="3.8" r="0.9" fill={color} stroke="none" />
          </>
        )}

        {name === 'bridge' && (
          <>
            <Path d="M2.6 9.8 H21.4" />
            <Path d="M2.6 6.8 C7 4.4 17 4.4 21.4 6.8" />
            <Path d="M6.2 8.4 V9.8 M12 6.3 V9.8 M17.8 8.4 V9.8" />
            <Path d="M5.2 9.8 C5.2 14.6 8.2 18.2 12 18.2 C15.8 18.2 18.8 14.6 18.8 9.8" />
            <Path d="M3 21.1 C4.2 20.1 5.4 20.1 6.6 21.1 C7.8 22.1 9 22.1 10.2 21.1" />
            <Path d="M13.8 21.1 C15 20.1 16.2 20.1 17.4 21.1 C18.6 22.1 19.8 22.1 21 21.1" />
          </>
        )}

        {name === 'river' && (
          <>
            <Path d="M2.8 7.2 C4.7 5.4 6.5 5.4 8.4 7.2 C10.3 9 12.1 9 14 7.2 C15.9 5.4 17.7 5.4 19.6 7.2" />
            <Path d="M4.4 12 C6.3 10.2 8.1 10.2 10 12 C11.9 13.8 13.7 13.8 15.6 12 C17.5 10.2 19.3 10.2 21.2 12" />
            <Path d="M2.8 16.8 C4.7 15 6.5 15 8.4 16.8 C10.3 18.6 12.1 18.6 14 16.8 C15.9 15 17.7 15 19.6 16.8" />
          </>
        )}

        {name === 'ruins' && (
          <>
            <Path d="M4 20.5 H20" />
            <Path d="M6.6 20.5 V9.6 M9.8 20.5 V9.6 M6 9.6 H10.4" />
            <Path d="M5.2 9.4 L8.2 6.2 L11.4 8.2" />
            <Path d="M15.2 20.5 V14.4 M18.2 20.5 V12.6" />
            <Path d="M14.6 14.4 L16.4 13.4 L18.9 12.6" />
            <Path d="M12.6 20.5 L13.6 19.1 H15.1" />
          </>
        )}

        {name === 'mountains' && (
          <>
            <Path d="M2.4 19.6 L9.2 6.8 L13 13.8 L15.8 9.4 L21.6 19.6 Z" />
            <Path d="M6.5 12.2 L8.6 13.8 L10.3 12.2" />
            <Path d="M15.8 9.4 L16.6 12.2 L17.8 11.4 L18.6 13.4" />
          </>
        )}

        {name === 'forest' && (
          <>
            <Path d="M12 2.8 L7.2 10.2 H9.8 L5.4 16 H10.2 L7.4 20.6 H16.6 L13.8 16 H18.6 L14.2 10.2 H16.8 Z" />
            <Path d="M12 20.6 V22.3" />
          </>
        )}
      </G>
    </Svg>
  );
}
