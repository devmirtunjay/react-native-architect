import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Link, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '@/store/theme-store';

export default function NotFoundScreen() {
  const colors = useThemeStore((state) => state.colors);

  return (
    <>
      <Stack.Screen options={{ title: 'Oops! Screen Not Found', headerShown: true }} />
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Ionicons name="alert-circle-outline" size={64} color={colors.warning} />
        <Text style={[styles.title, { color: colors.text }]}>This screen doesn't exist.</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          The link or route you navigated to could not be found.
        </Text>

        <Link href="/" style={[styles.link, { color: colors.primary }]}>
          Go to home screen!
        </Link>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginTop: 16,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 24,
  },
  link: {
    fontSize: 16,
    fontWeight: '600',
    paddingVertical: 12,
  },
});
