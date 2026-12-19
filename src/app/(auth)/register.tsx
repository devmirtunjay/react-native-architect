import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/layout/screen-container';
import { AppHeader } from '@/components/layout/app-header';
import { RegisterForm } from '@/features/auth/components/register-form';
import { useThemeStore } from '@/store/theme-store';
import { useResponsive } from '@/hooks/use-responsive';

export default function RegisterScreen() {
  const router = useRouter();
  const colors = useThemeStore((state) => state.colors);
  const { isSmallScreen, formMaxWidth } = useResponsive();

  return (
    <ScreenContainer
      scrollable
      edges={['top', 'bottom', 'left', 'right']}
      maxContentWidth={formMaxWidth}
      header={<AppHeader title="Create Account" showBack onBackPress={() => router.back()} />}
      contentContainerStyle={[
        styles.container,
        { paddingHorizontal: isSmallScreen ? 16 : 24 },
      ]}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Get Started</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Join React Native Architect and accelerate your workflow
        </Text>
      </View>

      <RegisterForm />

      <View style={styles.footerRow}>
        <Text style={[styles.footerText, { color: colors.textSecondary }]}>
          Already have an account?{' '}
        </Text>
        <TouchableOpacity onPress={() => router.replace('/(auth)/login')} activeOpacity={0.7}>
          <Text style={[styles.signInLink, { color: colors.primary }]}>Sign In</Text>
        </TouchableOpacity>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingVertical: 24,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
  },
  subtitle: {
    fontSize: 14,
    marginTop: 6,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
    marginBottom: 16,
  },
  footerText: {
    fontSize: 14,
  },
  signInLink: {
    fontSize: 14,
    fontWeight: '700',
  },
});
