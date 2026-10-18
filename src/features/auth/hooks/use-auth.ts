import { useState } from 'react';
import { useAuthStore } from '@/store/auth-store';
import { authService } from '../services/auth-service';
import { LoginCredentials, RegisterCredentials } from '../types';

export function useAuth() {
  const { user, token, isAuthenticated, isLoading: isRestoring, login: storeLogin, logout: storeLogout } = useAuthStore();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const login = async (credentials: LoginCredentials) => {
    setIsSubmitting(true);
    setError(null);
    try {
      const session = await authService.login(credentials);
      await storeLogin(session.token, session.user);
      return session;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Login failed. Please check credentials.';
      setError(msg);
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  const register = async (credentials: RegisterCredentials) => {
    setIsSubmitting(true);
    setError(null);
    try {
      const session = await authService.register(credentials);
      await storeLogin(session.token, session.user);
      return session;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Registration failed.';
      setError(msg);
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  const logout = async () => {
    setIsSubmitting(true);
    try {
      await authService.logout();
      await storeLogout();
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    user,
    token,
    isAuthenticated,
    isRestoring,
    isSubmitting,
    error,
    login,
    register,
    logout,
  };
}
