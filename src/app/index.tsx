import React from 'react';
import { Redirect } from 'expo-router';
import { useAuthStore } from '@/store/auth-store';
import { AppLoader } from '@/components/ui/app-loader';
import { ScreenContainer } from '@/components/layout/screen-container';

/**
 * Entry route responsible for authentication-based navigation redirection
 */
export default function IndexRoute() {
  const { isAuthenticated, isLoading } = useAuthStore();

  if (isLoading) {
    return (
      <ScreenContainer>
        <AppLoader fullScreen message="Initializing application..." />
      </ScreenContainer>
    );
  }

  if (isAuthenticated) {
    return <Redirect href="/(drawer)" />;
  }

  return <Redirect href="/(auth)/login" />;
}
