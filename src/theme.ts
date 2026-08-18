export const theme = {
  colors: {
    background: '#0E1116',
    surface: '#171C24',
    surfaceAlt: '#1F2732',
    primary: '#4CC9F0',
    primaryDark: '#3A9FC0',
    accent: '#F72585',
    text: '#F5F7FA',
    textMuted: '#9AA6B2',
    border: '#26303C',
    success: '#4ADE80',
  },
  radius: {
    sm: 8,
    md: 14,
    lg: 22,
    pill: 999,
  },
  spacing: (n: number) => n * 4,
};

export type Theme = typeof theme;
