import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet, ViewStyle } from 'react-native';
import { useThemeStore } from '@/store/theme-store';

export interface AppLoaderProps {
  size?: 'small' | 'large';
  color?: string;
  message?: string;
  fullScreen?: boolean;
  style?: ViewStyle;
}

export const AppLoader: React.FC<AppLoaderProps> = ({
  size = 'large',
  color,
  message,
  fullScreen = false,
  style,
}) => {
  const colors = useThemeStore((state) => state.colors);
  const spinnerColor = color || colors.primary;

  const content = (
    <View style={[styles.container, fullScreen && styles.fullScreenContainer, style]}>
      <ActivityIndicator size={size} color={spinnerColor} />
      {message && (
        <Text style={[styles.message, { color: colors.textSecondary }]}>
          {message}
        </Text>
      )}
    </View>
  );

  return content;
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullScreenContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  message: {
    marginTop: 12,
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
});
