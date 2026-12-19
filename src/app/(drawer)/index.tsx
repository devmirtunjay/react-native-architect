import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer } from '@/components/layout/screen-container';
import { useAuth } from '@/features/auth/hooks/use-auth';
import { useThemeStore } from '@/store/theme-store';
import { useResponsive } from '@/hooks/use-responsive';

export default function DrawerDashboardScreen() {
  const router = useRouter();
  const colors = useThemeStore((state) => state.colors);
  const { user } = useAuth();
  const { isTablet, isLandscape, horizontalPadding, contentMaxWidth } = useResponsive();
  const cardWidth = isTablet || isLandscape ? '23.5%' : '48%';

  const architectureHighlights = [
    {
      icon: 'folder-open-outline' as const,
      title: 'Feature-First Structure',
      description: 'Domain-driven isolation for Auth, Profile, and Notifications.',
    },
    {
      icon: 'git-network-outline' as const,
      title: 'Expo Router Navigation',
      description: 'Unified Stack, Drawer, and Bottom Tabs with typed routing.',
    },
    {
      icon: 'flash-outline' as const,
      title: 'Zustand State & Storage',
      description: 'Zero-boilerplate global store with persistent AsyncStorage.',
    },
    {
      icon: 'cloud-done-outline' as const,
      title: 'API Client & Sockets',
      description: 'Axios interceptors with token injection and live WebSocket manager.',
    },
  ];

  return (
    <ScreenContainer
      scrollable
      edges={['left', 'right', 'bottom']}
      maxContentWidth={contentMaxWidth}
      contentContainerStyle={[styles.container, { padding: horizontalPadding }]}
    >
      {/* Welcome Banner */}
      <View style={[styles.banner, { backgroundColor: colors.primary }]}>
        <View style={styles.bannerContent}>
          <Text style={styles.bannerGreeting}>Welcome back,</Text>
          <Text style={styles.bannerName}>{user?.name || 'Developer'} 👋</Text>
          <Text style={styles.bannerSubtitle}>
            Your React Native enterprise architecture is ready to build upon.
          </Text>
        </View>
        <Ionicons name="sparkles" size={48} color="rgba(255,255,255,0.25)" />
      </View>

      {/* Quick Navigation to Tabs */}
      <Text style={[styles.sectionTitle, { color: colors.text }]}>Quick Access</Text>
      <View style={styles.quickActionsGrid}>
        <TouchableOpacity
          style={[styles.quickCard, { width: cardWidth, backgroundColor: colors.card, borderColor: colors.border }]}
          onPress={() => router.push('/(tab)')}
          activeOpacity={0.7}
        >
          <View style={[styles.quickIconBg, { backgroundColor: colors.primary + '18' }]}>
            <Ionicons name="home-outline" size={24} color={colors.primary} />
          </View>
          <Text style={[styles.quickCardTitle, { color: colors.text }]}>Tab Home</Text>
          <Text style={[styles.quickCardSub, { color: colors.textSecondary }]}>Bottom tabs flow</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.quickCard, { width: cardWidth, backgroundColor: colors.card, borderColor: colors.border }]}
          onPress={() => router.push('/(tab)/explore')}
          activeOpacity={0.7}
        >
          <View style={[styles.quickIconBg, { backgroundColor: colors.success + '18' }]}>
            <Ionicons name="compass-outline" size={24} color={colors.success} />
          </View>
          <Text style={[styles.quickCardTitle, { color: colors.text }]}>Explore</Text>
          <Text style={[styles.quickCardSub, { color: colors.textSecondary }]}>Search & items</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.quickCard, { width: cardWidth, backgroundColor: colors.card, borderColor: colors.border }]}
          onPress={() => router.push('/(tab)/notifications')}
          activeOpacity={0.7}
        >
          <View style={[styles.quickIconBg, { backgroundColor: colors.warning + '18' }]}>
            <Ionicons name="notifications-outline" size={24} color={colors.warning} />
          </View>
          <Text style={[styles.quickCardTitle, { color: colors.text }]}>Alerts</Text>
          <Text style={[styles.quickCardSub, { color: colors.textSecondary }]}>Live notifications</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.quickCard, { width: cardWidth, backgroundColor: colors.card, borderColor: colors.border }]}
          onPress={() => router.push('/(drawer)/profile')}
          activeOpacity={0.7}
        >
          <View style={[styles.quickIconBg, { backgroundColor: '#8B5CF6' + '18' }]}>
            <Ionicons name="person-outline" size={24} color="#8B5CF6" />
          </View>
          <Text style={[styles.quickCardTitle, { color: colors.text }]}>Profile</Text>
          <Text style={[styles.quickCardSub, { color: colors.textSecondary }]}>Manage account</Text>
        </TouchableOpacity>
      </View>

      {/* Architecture Highlights */}
      <Text style={[styles.sectionTitle, { color: colors.text, marginTop: 24 }]}>
        Architecture Capabilities
      </Text>
      {architectureHighlights.map((item, index) => (
        <View
          key={index}
          style={[styles.featureCard, { backgroundColor: colors.card, borderColor: colors.border }]}
        >
          <View style={[styles.featureIconWrapper, { backgroundColor: colors.surfaceVariant }]}>
            <Ionicons name={item.icon} size={22} color={colors.primary} />
          </View>
          <View style={styles.featureContent}>
            <Text style={[styles.featureTitle, { color: colors.text }]}>{item.title}</Text>
            <Text style={[styles.featureDesc, { color: colors.textSecondary }]}>
              {item.description}
            </Text>
          </View>
        </View>
      ))}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  banner: {
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  bannerContent: {
    flex: 1,
    marginRight: 12,
  },
  bannerGreeting: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 14,
    fontWeight: '500',
  },
  bannerName: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '800',
    marginTop: 2,
  },
  bannerSubtitle: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 13,
    marginTop: 6,
    lineHeight: 18,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 14,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  quickCard: {
    width: '48%',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 14,
  },
  quickIconBg: {
    width: 44,
    height: 44,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  quickCardTitle: {
    fontSize: 15,
    fontWeight: '700',
  },
  quickCardSub: {
    fontSize: 12,
    marginTop: 2,
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 10,
  },
  featureIconWrapper: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 15,
    fontWeight: '600',
  },
  featureDesc: {
    fontSize: 13,
    marginTop: 2,
    lineHeight: 18,
  },
});
