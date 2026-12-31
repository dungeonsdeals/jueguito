import React from 'react';
import { StyleSheet } from 'react-native';
import Svg, {
  Circle,
  Defs,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';

interface Brick {
  x: number;
  y: number;
  width: number;
  height: number;
  light: boolean;
}

/** Ladrillos de piedra generados de forma determinista para no cambiar entre renders. */
const BRICKS: Brick[] = (() => {
  const bricks: Brick[] = [];
  const widths = [112, 78, 96, 128, 88, 104, 72, 118, 90];
  let seed = 7;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  const rowHeight = 58;
  let row = 0;
  for (let y = -26; y < 880; y += rowHeight) {
    let x = row % 2 === 0 ? -42 : -92;
    while (x < 400) {
      const width = widths[Math.floor(random() * widths.length)];
      bricks.push({
        x,
        y,
        width: width - 4,
        height: rowHeight - 4,
        light: row % 3 === 0,
      });
      x += width;
    }
    row += 1;
  }
  return bricks;
})();

const MOTES = [
  { x: 58, y: 168, r: 1.2, o: 0.35 },
  { x: 332, y: 232, r: 1.5, o: 0.28 },
  { x: 88, y: 454, r: 1, o: 0.22 },
  { x: 304, y: 512, r: 1.3, o: 0.24 },
  { x: 44, y: 690, r: 1.4, o: 0.18 },
  { x: 348, y: 748, r: 1.1, o: 0.2 },
  { x: 168, y: 126, r: 0.9, o: 0.4 },
  { x: 246, y: 64, r: 1.1, o: 0.3 },
];

interface MedievalBackdropProps {
  /** Resplandor superior con el color del jugador; si se omite, solo luz de antorcha. */
  glowColor?: string;
}

/**
 * Fondo de mazmorra: muro de piedra, luz de antorcha, arco gótico y viñeta.
 * Se dibuja con SVG para que se vea nítido en cualquier tamaño de pantalla.
 */
export function MedievalBackdrop({ glowColor }: MedievalBackdropProps) {
  return (
    <Svg
      width="100%"
      height="100%"
      viewBox="0 0 390 844"
      preserveAspectRatio="xMidYMid slice"
      style={StyleSheet.absoluteFill}
      pointerEvents="none"
    >
      <Defs>
        <LinearGradient id="dd-bg" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0" stopColor="#1A231C" />
          <Stop offset="0.42" stopColor="#101712" />
          <Stop offset="1" stopColor="#070A08" />
        </LinearGradient>
        <RadialGradient id="dd-warm" cx="50%" cy="8%" r="62%">
          <Stop offset="0" stopColor="#D98B3A" stopOpacity="0.3" />
          <Stop offset="0.55" stopColor="#8E5A25" stopOpacity="0.1" />
          <Stop offset="1" stopColor="#8E5A25" stopOpacity="0" />
        </RadialGradient>
        <RadialGradient id="dd-green" cx="50%" cy="58%" r="72%">
          <Stop offset="0" stopColor="#3D5B42" stopOpacity="0.26" />
          <Stop offset="0.6" stopColor="#263D2B" stopOpacity="0.08" />
          <Stop offset="1" stopColor="#263D2B" stopOpacity="0" />
        </RadialGradient>
        <RadialGradient id="dd-vignette" cx="50%" cy="42%" r="78%">
          <Stop offset="0.5" stopColor="#020403" stopOpacity="0" />
          <Stop offset="0.82" stopColor="#020403" stopOpacity="0.42" />
          <Stop offset="1" stopColor="#020403" stopOpacity="0.86" />
        </RadialGradient>
        {glowColor ? (
          <RadialGradient id="dd-player-glow" cx="50%" cy="18%" r="68%">
            <Stop offset="0" stopColor={glowColor} stopOpacity="0.32" />
            <Stop offset="0.5" stopColor={glowColor} stopOpacity="0.12" />
            <Stop offset="1" stopColor={glowColor} stopOpacity="0" />
          </RadialGradient>
        ) : null}
      </Defs>

      <Rect x="0" y="0" width="390" height="844" fill="url(#dd-bg)" />
      <Rect x="0" y="0" width="390" height="844" fill="url(#dd-warm)" />
      <Rect x="0" y="0" width="390" height="844" fill="url(#dd-green)" />
      {glowColor ? (
        <Rect
          x="0"
          y="0"
          width="390"
          height="844"
          fill="url(#dd-player-glow)"
        />
      ) : null}

      {BRICKS.map((brick, index) => (
        <Rect
          key={index}
          x={brick.x}
          y={brick.y}
          width={brick.width}
          height={brick.height}
          rx={2.5}
          fill={brick.light ? '#DCE5D8' : '#95A48F'}
          fillOpacity={brick.light ? 0.028 : 0.014}
          stroke="#C9D6C2"
          strokeOpacity={0.045}
          strokeWidth={1}
        />
      ))}

      {/* Arco gótico que enmarca los contadores */}
      <Path
        d="M42 850 L42 366 C42 214 120 126 195 92 C270 126 348 214 348 366 L348 850"
        fill="none"
        stroke="#D8B56B"
        strokeOpacity="0.085"
        strokeWidth="2.5"
      />
      <Path
        d="M62 850 L62 370 C62 232 132 150 195 118 C258 150 328 232 328 370 L328 850"
        fill="none"
        stroke="#D8B56B"
        strokeOpacity="0.055"
        strokeWidth="1.5"
      />
      <Path
        d="M195 92 L186 104 L195 100 L204 104 Z"
        fill="#D8B56B"
        fillOpacity="0.16"
      />

      {MOTES.map((mote, index) => (
        <Circle
          key={index}
          cx={mote.x}
          cy={mote.y}
          r={mote.r}
          fill="#F3D28C"
          fillOpacity={mote.o}
        />
      ))}

      <Rect x="0" y="0" width="390" height="844" fill="url(#dd-vignette)" />
    </Svg>
  );
}
