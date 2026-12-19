import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/layout/screen-container';
import { ProfileCard } from '@/features/profile/components/profile-card';
import { useProfile } from '@/features/profile/hooks/use-profile';
import { AppLoader } from '@/components/ui/app-loader';
import { AppInput } from '@/components/ui/app-input';
import { AppButton } from '@/components/ui/app-button';
import { useAuth } from '@/features/auth/hooks/use-auth';
import { useThemeStore } from '@/store/theme-store';
import { useResponsive } from '@/hooks/use-responsive';

export default function DrawerProfileScreen() {
  const router = useRouter();
  const colors = useThemeStore((state) => state.colors);
  const { horizontalPadding } = useResponsive();
  const { profile, stats, isLoading, isUpdating, refresh, updateProfile } = useProfile();
  const { logout } = useAuth();

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');

  const startEdit = () => {
    if (profile) {
      setName(profile.name);
      setBio(profile.bio || '');
      setIsEditing(true);
    }
  };

  const handleSave = async () => {
    try {
      await updateProfile({ name, bio });
      setIsEditing(false);
      Alert.alert('Success', 'Profile updated successfully.');
    } catch {
      Alert.alert('Error', 'Failed to update profile.');
    }
  };

  const handleLogout = async () => {
    await logout();
    router.replace('/(auth)/login');
  };

  if (isLoading && !profile) {
    return (
      <ScreenContainer edges={['left', 'right', 'bottom']}>
        <AppLoader fullScreen message="Loading profile..." />
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer
      scrollable
      edges={['left', 'right', 'bottom']}
      maxContentWidth={680}
      refreshing={isLoading}
      onRefresh={refresh}
      contentContainerStyle={[styles.container, { padding: horizontalPadding }]}
    >
      {profile && <ProfileCard profile={profile} stats={stats} />}

      {isEditing ? (
        <View style={[styles.editSection, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Edit Profile</Text>

          <AppInput
            label="Full Name"
            value={name}
            onChangeText={setName}
            placeholder="Your name"
          />

          <AppInput
            label="Bio"
            value={bio}
            onChangeText={setBio}
            placeholder="Tell us about yourself"
            multiline
            numberOfLines={3}
          />

          <View style={styles.actionRow}>
            <AppButton
              title="Cancel"
              variant="outline"
              onPress={() => setIsEditing(false)}
              style={styles.actionBtn}
            />
            <AppButton
              title="Save Changes"
              onPress={handleSave}
              isLoading={isUpdating}
              style={styles.actionBtn}
            />
          </View>
        </View>
      ) : (
        <AppButton
          title="Edit Profile"
          variant="outline"
          onPress={startEdit}
          style={styles.editBtn}
        />
      )}

      <AppButton
        title="Sign Out"
        variant="danger"
        onPress={handleLogout}
        style={styles.logoutBtn}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  editSection: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 16,
  },
  actionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
  actionBtn: {
    flex: 1,
    minWidth: 120,
  },
  editBtn: {
    marginBottom: 12,
  },
  logoutBtn: {
    marginTop: 8,
  },
});
