import { SubjectKey, SubjectMeta } from '../types';

export const colors = {
  primary: '#6245E0',
  primaryPress: '#5238CC',
  primarySoft: '#EDE8FF',
  primarySoft2: '#D5CAFF',
  onPrimary: '#FFFFFF',

  coral: '#E5714A',
  coralSoft: '#FEF0EA',
  mint: '#3DB89C',
  mintSoft: '#E8F9F5',
  amber: '#D4A030',
  amberSoft: '#FEF8E8',
  rose: '#DC6870',
  roseSoft: '#FDEEF0',
  sky: '#4D9ED4',
  skySoft: '#EAF4FD',

  bg: '#F8F7FF',
  surface: '#FFFFFF',
  surface2: '#F2F0FA',
  surface3: '#ECEAF5',
  border: '#E4E0F5',
  borderStrong: '#C8C3E0',

  text: '#1A1530',
  textMuted: '#66638A',
  textFaint: '#9C99BE',

  danger: '#D93025',
  dangerSoft: '#FDECEA',
  success: '#2D9E6B',
};

export const darkColors = {
  primary: '#8B72F5',
  primaryPress: '#7A5EE8',
  primarySoft: '#2A1F5A',
  primarySoft2: '#3D2E80',
  onPrimary: '#0F0B2A',

  coral: '#EF8A6A',
  coralSoft: '#3A1F14',
  mint: '#5ACEB6',
  mintSoft: '#0F2E28',
  amber: '#E0B854',
  amberSoft: '#302510',
  rose: '#E88490',
  roseSoft: '#301015',
  sky: '#6BB8E8',
  skySoft: '#0E2538',

  bg: '#12101E',
  surface: '#1C192E',
  surface2: '#221F35',
  surface3: '#2A2742',
  border: '#332F50',
  borderStrong: '#4A4570',

  text: '#F0EEF8',
  textMuted: '#9B98C0',
  textFaint: '#6A677A',

  danger: '#F07070',
  dangerSoft: '#3A1515',
  success: '#5CD09A',
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const radius = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 28,
  full: 999,
};

export const fontSize = {
  xs: 11,
  sm: 13,
  md: 15,
  lg: 17,
  xl: 20,
  xxl: 24,
  display: 32,
  hero: 42,
};

export const fontWeight = {
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
};

export const shadow = {
  sm: {
    shadowColor: '#28165A',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#28165A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  fab: {
    shadowColor: '#6245E0',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 8,
  },
};

export const SUBJECTS: Record<SubjectKey, SubjectMeta> = {
  matematica: { label: 'Matemática', color: colors.primary, soft: colors.primarySoft },
  historia:   { label: 'História',   color: colors.amber,   soft: colors.amberSoft },
  ciencias:   { label: 'Ciências',   color: colors.mint,    soft: colors.mintSoft },
  literatura: { label: 'Literatura', color: colors.rose,    soft: colors.roseSoft },
  geografia:  { label: 'Geografia',  color: colors.sky,     soft: colors.skySoft },
  aviso:      { label: 'Aviso',      color: colors.coral,   soft: colors.coralSoft },
};

export const AVATAR_COLORS = [
  colors.primary, colors.coral, colors.mint,
  colors.amber,   colors.rose,  colors.sky,
];

export function avatarColor(name: string): string {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = ((h * 31 + name.charCodeAt(i)) >>> 0);
  return AVATAR_COLORS[h % AVATAR_COLORS.length];
}

export function initials(name: string): string {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? '') + (parts[1]?.[0] ?? parts[0]?.[1] ?? '')).toUpperCase();
}
