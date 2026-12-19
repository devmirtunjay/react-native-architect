import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer } from '@/components/layout/screen-container';
import { useAuth } from '@/features/auth/hooks/use-auth';
import { useThemeStore } from '@/store/theme-store';
import { useResponsive } from '@/hooks/use-responsive';

export default function TabHomeScreen() {
  const router = useRouter();
  const colors = useThemeStore((state) => state.colors);
  const { user } = useAuth();
  const { horizontalPadding, contentMaxWidth } = useResponsive();

  const feedItems = [
    {
      id: '1',
      title: 'Component Architecture',
      desc: 'Atomic design with AppButton, AppInput, and AppLoader in src/components/ui.',
      tag: 'UI Library',
      color: colors.primary,
    },
    {
      id: '2',
      title: 'Feature-Driven Modules',
      desc: 'Clean separation between hooks, services, types, and components per feature.',
      tag: 'Architecture',
      color: colors.success,
    },
    {
      id: '3',
      title: 'Global Stores & Persistence',
      desc: 'Reactive Zustand stores with automatic storage synchronization.',
      tag: 'State',
      color: colors.warning,
    },
  ];

  return (
    <ScreenContainer
      scrollable
      edges={['left', 'right', 'bottom']}
      maxContentWidth={contentMaxWidth}
      contentContainerStyle={[styles.container, { padding: horizontalPadding }]}
    >
      <View style={styles.topHeader}>
        <View style={styles.topHeaderTextCol}>
          <Text style={[styles.greeting, { color: colors.textSecondary }]}>Hello,</Text>
          <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
            {user?.name || 'Architect User'}
          </Text>
        </View>
        <TouchableOpacity
          style={[styles.drawerNavButton, { backgroundColor: colors.surfaceVariant }]}
          onPress={() => router.replace('/(drawer)')}
          activeOpacity={0.7}
        >
          <Ionicons name="apps-outline" size={20} color={colors.text} />
        </TouchableOpacity>
      </View>

      <View style={[styles.highlightBox, { backgroundColor: colors.primary + '12', borderColor: colors.primary + '30' }]}>
        <Ionicons name="rocket-outline" size={24} color={colors.primary} />
        <View style={styles.highlightTextCol}>
          <Text style={[styles.highlightTitle, { color: colors.primary }]}>Production Ready Boilerplate</Text>
          <Text style={[styles.highlightDesc, { color: colors.textSecondary }]}>
            Push this codebase to GitHub and clone anytime to jumpstart new React Native apps.
          </Text>
        </View>
      </View>

      <Text style={[styles.sectionHeading, { color: colors.text }]}>Featured Architecture Pillars</Text>

      {feedItems.map((item) => (
        <View
          key={item.id}
          style={[styles.feedCard, { backgroundColor: colors.card, borderColor: colors.border }]}
        >
          <View style={[styles.tagBadge, { backgroundColor: item.color + '18' }]}>
            <Text style={[styles.tagText, { color: item.color }]}>{item.tag}</Text>
          </View>
          <Text style={[styles.cardTitle, { color: colors.text }]}>{item.title}</Text>
          <Text style={[styles.cardDesc, { color: colors.textSecondary }]}>{item.desc}</Text>
        </View>
      ))}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  topHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  topHeaderTextCol: {
    flex: 1,
    marginRight: 12,
  },
  greeting: {
    fontSize: 14,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
  },
  drawerNavButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  highlightBox: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 24,
    gap: 12,
  },
  highlightTextCol: {
    flex: 1,
  },
  highlightTitle: {
    fontSize: 15,
    fontWeight: '700',
  },
  highlightDesc: {
    fontSize: 13,
    marginTop: 4,
    lineHeight: 18,
  },
  sectionHeading: {
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 12,
  },
  feedCard: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 12,
  },
  tagBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 8,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '700',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  cardDesc: {
    fontSize: 13,
    marginTop: 4,
    lineHeight: 19,
  },
});
