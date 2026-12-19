import React, { useRef, useState } from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { AppInput, AppInputRef } from '@/components/ui/app-input';
import { AppButton } from '@/components/ui/app-button';
import { useAuth } from '../hooks/use-auth';
import { validators } from '@/utils/validators';
import { useThemeStore } from '@/store/theme-store';

export const RegisterForm: React.FC = () => {
  const router = useRouter();
  const colors = useThemeStore((state) => state.colors);
  const { register, isSubmitting } = useAuth();

  const emailRef = useRef<AppInputRef>(null);
  const passwordRef = useRef<AppInputRef>(null);
  const confirmPasswordRef = useRef<AppInputRef>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<{
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    general?: string;
  }>({});

  const validate = (): boolean => {
    const newErrors: {
      name?: string;
      email?: string;
      password?: string;
      confirmPassword?: string;
    } = {};

    if (!validators.isNotEmpty(name)) {
      newErrors.name = 'Full name is required';
    }

    if (!validators.isNotEmpty(email)) {
      newErrors.email = 'Email is required';
    } else if (!validators.isValidEmail(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    const passwordValidation = validators.isValidPassword(password);
    if (!passwordValidation.isValid) {
      newErrors.password = passwordValidation.message;
    }

    if (password !== confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    try {
      await register({ name, email, password, confirmPassword });
      router.replace('/(drawer)');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Registration failed. Please try again.';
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
        label="Full Name"
        placeholder="Jane Doe"
        value={name}
        onChangeText={(text) => {
          setName(text);
          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
        }}
        autoCapitalize="words"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => emailRef.current?.focus()}
        error={errors.name}
      />

      <AppInput
        ref={emailRef}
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
        placeholder="Create a password"
        value={password}
        onChangeText={(text) => {
          setPassword(text);
          if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
        }}
        isPassword
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => confirmPasswordRef.current?.focus()}
        error={errors.password}
      />

      <AppInput
        ref={confirmPasswordRef}
        label="Confirm Password"
        placeholder="Re-enter your password"
        value={confirmPassword}
        onChangeText={(text) => {
          setConfirmPassword(text);
          if (errors.confirmPassword) setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
        }}
        isPassword
        returnKeyType="done"
        onSubmitEditing={handleSubmit}
        error={errors.confirmPassword}
      />

      <AppButton
        title="Create Account"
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
