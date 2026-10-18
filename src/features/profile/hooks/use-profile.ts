import { useState, useEffect, useCallback } from 'react';
import { profileService } from '../services/profile-service';
import { UserProfile, ProfileStats, UpdateProfilePayload } from '../types';
import { useAuthStore } from '@/store/auth-store';

export function useProfile() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [stats, setStats] = useState<ProfileStats | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isUpdating, setIsUpdating] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const { updateUser } = useAuthStore();

  const fetchProfile = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [userProfile, profileStats] = await Promise.all([
        profileService.getProfile(),
        profileService.getStats(),
      ]);
      setProfile(userProfile);
      setStats(profileStats);
      updateUser({
        name: userProfile.name,
        email: userProfile.email,
        avatarUrl: userProfile.avatarUrl,
      });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to load profile';
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  }, [updateUser]);

  const updateProfile = async (payload: UpdateProfilePayload) => {
    setIsUpdating(true);
    try {
      const updated = await profileService.updateProfile(payload);
      setProfile(updated);
      updateUser({ name: updated.name });
      return updated;
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to update profile';
      setError(msg);
      throw err;
    } finally {
      setIsUpdating(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  return {
    profile,
    stats,
    isLoading,
    isUpdating,
    error,
    refresh: fetchProfile,
    updateProfile,
  };
}
