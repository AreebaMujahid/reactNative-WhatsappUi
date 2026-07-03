export const colors = {
  primary: '#25D366',
  primaryDark: '#128C7E',
  secondary: '#075E54',
  background: '#FFFFFF',
  backgroundDark: '#111B21',
  surface: '#F0F2F5',
  surfaceDark: '#1F2C34',
  text: '#111B21',
  textSecondary: '#667781',
  textLight: '#FFFFFF',
  border: '#E9EDEF',
  borderDark: '#2A3942',
  error: '#EA4335',
  success: '#34A853',
  warning: '#FBBC05',
  overlay: 'rgba(0, 0, 0, 0.5)',
  transparent: 'transparent',
} as const;

export type ColorKey = keyof typeof colors;
