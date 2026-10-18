import { useThemeStore } from '@/store/theme-store';
import { ThemeColors } from '@/constants/colors';

/**
 * Hook to retrieve current theme colors or select a specific theme color key
 */
export function useThemeColor<K extends keyof ThemeColors>(colorName?: K): ThemeColors | ThemeColors[K] {
  const colors = useThemeStore((state) => state.colors);

  if (colorName) {
    return colors[colorName];
  }
  return colors;
}
