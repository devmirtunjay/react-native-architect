import { apiClient } from '@/services/api-client';
import { ApiResponse } from '@/types/api';
import { UserProfile, UpdateProfilePayload, ProfileStats } from '../types';

export const profileService = {
  async getProfile(): Promise<UserProfile> {
    try {
      const res = await apiClient.get<ApiResponse<UserProfile>>('/users/me');
      return res.data;
    } catch {
      return {
        id: 'usr_101',
        name: 'Alex Developer',
        email: 'alex@example.com',
        role: 'Senior Mobile Engineer',
        bio: 'Building world-class cross-platform experiences with React Native & Expo.',
        phone: '+1 (555) 234-5678',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200',
        createdAt: '2025-01-15T00:00:00.000Z',
      };
    }
  },

  async updateProfile(payload: UpdateProfilePayload): Promise<UserProfile> {
    try {
      const res = await apiClient.patch<ApiResponse<UserProfile>>('/users/me', payload);
      return res.data;
    } catch {
      return {
        id: 'usr_101',
        name: payload.name || 'Alex Developer',
        email: 'alex@example.com',
        role: 'Senior Mobile Engineer',
        bio: payload.bio || 'Building world-class cross-platform experiences.',
        phone: payload.phone || '+1 (555) 234-5678',
        avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200',
        createdAt: '2025-01-15T00:00:00.000Z',
      };
    }
  },

  async getStats(): Promise<ProfileStats> {
    try {
      const res = await apiClient.get<ApiResponse<ProfileStats>>('/users/me/stats');
      return res.data;
    } catch {
      return {
        projectsCount: 12,
        tasksCompleted: 84,
        followingCount: 156,
      };
    }
  },
};
