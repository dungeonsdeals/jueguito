export const colors = {
  background: '#0B0F0C',
  backgroundDeep: '#050705',
  surface: '#121814',
  surfaceRaised: '#19211B',
  ink: '#F3E7CE',
  inkSoft: '#CFC3AB',
  muted: '#978C78',
  line: '#5B4B32',
  gold: '#E7BF6A',
  goldBright: '#F8E2A6',
  goldDeep: '#A77B3D',
  bronze: '#6C522B',
  ember: '#E06A3C',
  moss: '#8AB173',
  overlay: 'rgba(3, 5, 4, 0.82)',
  white: '#FFFFFF',
};

/** Convierte un color #RRGGBB en rgba() con la transparencia indicada. */
export function withAlpha(hex: string, alpha: number): string {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((char) => char + char)
          .join('')
      : clean;
  const value = Number.parseInt(full, 16);
  if (!Number.isFinite(value)) return `rgba(0, 0, 0, ${alpha})`;
  const red = (value >> 16) & 255;
  const green = (value >> 8) & 255;
  const blue = value & 255;
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}

export const fonts = {
  display: 'GrenzeGotisch_800ExtraBold',
  label: 'Cinzel_700Bold',
  labelSoft: 'Cinzel_600SemiBold',
  body: 'Cinzel_500Medium',
  number: 'CinzelDecorative_700Bold',
};
