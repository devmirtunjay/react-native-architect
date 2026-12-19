import React, { useRef, useState } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { AppInput, AppInputRef } from '@/components/ui/app-input';
import { AppButton } from '@/components/ui/app-button';
import { useAuth } from '../hooks/use-auth';
import { validators } from '@/utils/validators';
import { useThemeStore } from '@/store/theme-store';

export const LoginForm: React.FC = () => {
  const router = useRouter();
  const colors = useThemeStore((state) => state.colors);
  const { login, isSubmitting } = useAuth();

  const passwordRef = useRef<AppInputRef>(null);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string; general?: string }>({});

  const validate = (): boolean => {
    const newErrors: { email?: string; password?: string } = {};

    if (!validators.isNotEmpty(email)) {
      newErrors.email = 'Email is required';
    } else if (!validators.isValidEmail(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!validators.isNotEmpty(password)) {
      newErrors.password = 'Password is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    try {
      await login({ email, password });
      router.replace('/(drawer)');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Invalid credentials. Please try again.';
      setErrors((prev) => ({ ...prev, general: msg }));
    }
  };

  return (
    <View style={styles.container}>
      {errors.general && (
        <View style={[styles.errorBanner, { backgroundColor: colors.danger + '1A', borderColor: colors.danger }]}>
          <Text style={[styles.errorBannerText, { color: colors.danger }]}>{errors.general}</Text>
        </View>
      )}

      <AppInput
        label="Email Address"
        placeholder="you@example.com"
        value={email}
        onChangeText={(text) => {
          setEmail(text);
          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
        }}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => passwordRef.current?.focus()}
        error={errors.email}
      />

      <AppInput
        ref={passwordRef}
        label="Password"
        placeholder="Enter your password"
        value={password}
        onChangeText={(text) => {
          setPassword(text);
          if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
        }}
        isPassword
        returnKeyType="done"
        onSubmitEditing={handleSubmit}
        error={errors.password}
      />

      <AppButton
        title="Sign In"
        onPress={handleSubmit}
        isLoading={isSubmitting}
        style={styles.button}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  button: {
    marginTop: 8,
  },
  errorBanner: {
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 16,
  },
  errorBannerText: {
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
  },
});
