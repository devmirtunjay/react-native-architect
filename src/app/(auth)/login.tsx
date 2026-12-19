import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer } from '@/components/layout/screen-container';
import { LoginForm } from '@/features/auth/components/login-form';
import { AppButton } from '@/components/ui/app-button';
import { useAuth } from '@/features/auth/hooks/use-auth';
import { useThemeStore } from '@/store/theme-store';
import { useResponsive } from '@/hooks/use-responsive';

export default function LoginScreen() {
  const router = useRouter();
  const colors = useThemeStore((state) => state.colors);
  const { isSmallScreen, formMaxWidth } = useResponsive();
  const { login } = useAuth();

  const handleDemoLogin = async () => {
    await login({ email: 'demo@architect.dev', password: 'password123' });
    router.replace('/(drawer)');
  };

  return (
    <ScreenContainer
      scrollable
      maxContentWidth={formMaxWidth}
      contentContainerStyle={[
        styles.container,
        {
          paddingHorizontal: isSmallScreen ? 16 : 24,
          paddingVertical: isSmallScreen ? 24 : 40,
        },
      ]}
    >
      <View style={styles.header}>
        <View style={[styles.logoBadge, { backgroundColor: colors.primary + '18' }]}>
          <Ionicons name="cube-outline" size={40} color={colors.primary} />
        </View>
        <Text style={[styles.title, { color: colors.text }]}>Welcome Back</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Sign in to your React Native Architect account
        </Text>
      </View>

      <LoginForm />

      <View style={styles.dividerRow}>
        <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
        <Text style={[styles.dividerText, { color: colors.textMuted }]}>OR</Text>
        <View style={[styles.dividerLine, { backgroundColor: colors.border }]} />
      </View>

      <AppButton
        title="Continue as Guest (Demo)"
        variant="outline"
        onPress={handleDemoLogin}
        style={styles.demoButton}
      />

      <View style={styles.footerRow}>
        <Text style={[styles.footerText, { color: colors.textSecondary }]}>
          Don't have an account?{' '}
        </Text>
        <TouchableOpacity onPress={() => router.push('/(auth)/register')} activeOpacity={0.7}>
          <Text style={[styles.signUpLink, { color: colors.primary }]}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingVertical: 40,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 32,
  },
  logoBadge: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 14,
    marginTop: 6,
    textAlign: 'center',
  },
  dividerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 24,
  },
  dividerLine: {
    flex: 1,
    height: 1,
  },
  dividerText: {
    marginHorizontal: 12,
    fontSize: 12,
    fontWeight: '600',
  },
  demoButton: {
    marginBottom: 24,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
  },
  signUpLink: {
    fontSize: 14,
    fontWeight: '700',
  },
});
