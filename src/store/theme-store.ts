import { create } from 'zustand';
import { Appearance } from 'react-native';
import { storage } from '@/utils/storage';
import { CONFIG } from '@/constants/config';
import { COLORS } from '@/constants/colors';

export type ThemeMode = 'light' | 'dark' | 'system';

interface ThemeState {
  mode: ThemeMode;
  isDark: boolean;
  colors: typeof COLORS.light;
  setMode: (mode: ThemeMode) => Promise<void>;
  initializeTheme: () => Promise<void>;
}

export const useThemeStore = create<ThemeState>((set) => ({
  mode: 'system',
  isDark: Appearance.getColorScheme() === 'dark',
  colors: Appearance.getColorScheme() === 'dark' ? COLORS.dark : COLORS.light,

  initializeTheme: async () => {
    const savedMode = await storage.get<ThemeMode>(CONFIG.STORAGE_KEYS.THEME_PREFERENCE);
    const mode = savedMode || 'system';
    const isDark =
      mode === 'system'
        ? Appearance.getColorScheme() === 'dark'
        : mode === 'dark';

    set({
      mode,
      isDark,
      colors: isDark ? COLORS.dark : COLORS.light,
    });
  },

  setMode: async (mode: ThemeMode) => {
    await storage.set(CONFIG.STORAGE_KEYS.THEME_PREFERENCE, mode);
    const isDark =
      mode === 'system'
        ? Appearance.getColorScheme() === 'dark'
        : mode === 'dark';

    set({
      mode,
      isDark,
      colors: isDark ? COLORS.dark : COLORS.light,
    });
  },
}));
