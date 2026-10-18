/**
 * Colors configuration for light and dark themes.
 * Easily extensible for brand design systems.
 */

const tintColorLight = '#2563EB';
const tintColorDark = '#60A5FA';

export const COLORS = {
  light: {
    text: '#111827',
    textSecondary: '#6B7280',
    textMuted: '#9CA3AF',
    background: '#FFFFFF',
    surface: '#F9FAFB',
    surfaceVariant: '#F3F4F6',
    border: '#E5E7EB',
    tint: tintColorLight,
    icon: '#6B7280',
    tabIconDefault: '#9CA3AF',
    tabIconSelected: tintColorLight,
    primary: '#2563EB',
    primaryForeground: '#FFFFFF',
    secondary: '#4B5563',
    success: '#10B981',
    warning: '#F59E0B',
    danger: '#EF4444',
    card: '#FFFFFF',
  },
  dark: {
    text: '#F9FAFB',
    textSecondary: '#9CA3AF',
    textMuted: '#6B7280',
    background: '#0F172A',
    surface: '#1E293B',
    surfaceVariant: '#334155',
    border: '#334155',
    tint: tintColorDark,
    icon: '#9CA3AF',
    tabIconDefault: '#64748B',
    tabIconSelected: tintColorDark,
    primary: '#3B82F6',
    primaryForeground: '#FFFFFF',
    secondary: '#94A3B8',
    success: '#34D399',
    warning: '#FBBF24',
    danger: '#F87171',
    card: '#1E293B',
  },
};

export type ThemeColors = typeof COLORS.light;
