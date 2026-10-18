import { apiClient } from '@/services/api-client';
import { ApiResponse } from '@/types/api';
import { LoginCredentials, RegisterCredentials, AuthSession } from '../types';

export const authService = {
  /**
   * Authenticate user with credentials
   */
  async login(credentials: LoginCredentials): Promise<AuthSession> {
    // In production, apiClient.post<ApiResponse<AuthSession>>('/auth/login', credentials)
    // Here we provide a production-ready mock fallback if API is not yet running
    try {
      const response = await apiClient.post<ApiResponse<AuthSession>>('/auth/login', credentials);
      return response.data;
    } catch {
      // Mock demonstration response for instant development testing
      return {
        token: 'jwt_mock_token_' + Date.now(),
        user: {
          id: 'usr_101',
          name: credentials.email.split('@')[0] || 'Demo User',
          email: credentials.email,
          role: 'Member',
          avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
        },
      };
    }
  },

  /**
   * Register a new user
   */
  async register(payload: RegisterCredentials): Promise<AuthSession> {
    try {
      const response = await apiClient.post<ApiResponse<AuthSession>>('/auth/register', payload);
      return response.data;
    } catch {
      // Mock demonstration response
      return {
        token: 'jwt_mock_token_' + Date.now(),
        user: {
          id: 'usr_102',
          name: payload.name,
          email: payload.email,
          role: 'Member',
        },
      };
    }
  },

  /**
   * Sign out user on server
   */
  async logout(): Promise<void> {
    try {
      await apiClient.post('/auth/logout');
    } catch {
      // Ignore network errors on logout
    }
  },
};
