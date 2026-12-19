import AsyncStorage from '@react-native-async-storage/async-storage';
import { Appearance } from 'react-native';
import { useThemeStore } from '../theme-store';
import { COLORS } from '@/constants/colors';

describe('useThemeStore', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
    jest.spyOn(Appearance, 'getColorScheme').mockReturnValue('light');
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('switches to dark and light modes and persists preference', async () => {
    await useThemeStore.getState().setMode('dark');
    expect(useThemeStore.getState().mode).toBe('dark');
    expect(useThemeStore.getState().isDark).toBe(true);
    expect(useThemeStore.getState().colors).toEqual(COLORS.dark);

    await useThemeStore.getState().setMode('light');
    expect(useThemeStore.getState().mode).toBe('light');
    expect(useThemeStore.getState().isDark).toBe(false);
    expect(useThemeStore.getState().colors).toEqual(COLORS.light);
  });

  it('restores saved theme preference on initializeTheme', async () => {
    await useThemeStore.getState().setMode('dark');
    useThemeStore.setState({ mode: 'light', isDark: false, colors: COLORS.light });

    await useThemeStore.getState().initializeTheme();
    expect(useThemeStore.getState().mode).toBe('dark');
    expect(useThemeStore.getState().isDark).toBe(true);
  });
});
