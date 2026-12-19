import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, useWindowDimensions } from 'react-native';
import {
  Drawer,
  DrawerContentScrollView,
  DrawerItemList,
  DrawerContentComponentProps,
} from 'expo-router/drawer';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useThemeStore } from '@/store/theme-store';
import { useAuth } from '@/features/auth/hooks/use-auth';
import { CONFIG } from '@/constants/config';

function CustomDrawerContent(props: DrawerContentComponentProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const colors = useThemeStore((state) => state.colors);
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    router.replace('/(auth)/login');
  };

  return (
    <View style={[styles.drawerContainer, { backgroundColor: colors.background }]}>
      <DrawerContentScrollView {...props} contentContainerStyle={styles.scrollContainer}>
        {/* User Info Header */}
        <View
          style={[
            styles.userSection,
            {
              borderBottomColor: colors.border,
              paddingTop: Math.max(insets.top + 16, 28),
            },
          ]}
        >
          <View style={[styles.avatarBadge, { backgroundColor: colors.primary }]}>
            <Text style={styles.avatarInitials}>
              {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
            </Text>
          </View>
          <Text style={[styles.userName, { color: colors.text }]}>{user?.name || 'Architect User'}</Text>
          <Text style={[styles.userEmail, { color: colors.textSecondary }]}>
            {user?.email || 'user@architect.dev'}
          </Text>
        </View>

        {/* Navigation list */}
        <View style={styles.itemList}>
          <DrawerItemList {...props} />
        </View>

        {/* Shortcuts Section */}
        <View style={[styles.shortcutSection, { borderTopColor: colors.border }]}>
          <Text style={[styles.sectionHeading, { color: colors.textMuted }]}>SHORTCUTS</Text>
          <TouchableOpacity
            style={styles.shortcutRow}
            onPress={() => router.push('/(tab)')}
            activeOpacity={0.7}
          >
            <Ionicons name="albums-outline" size={20} color={colors.textSecondary} />
            <Text style={[styles.shortcutLabel, { color: colors.text }]}>Tab Navigation</Text>
          </TouchableOpacity>
        </View>
      </DrawerContentScrollView>

      {/* Footer with Logout */}
      <View
        style={[
          styles.footer,
          {
            borderTopColor: colors.border,
            paddingBottom: Math.max(insets.bottom + 12, 20),
          },
        ]}
      >
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout} activeOpacity={0.7}>
          <Ionicons name="log-out-outline" size={20} color={colors.danger} />
          <Text style={[styles.logoutText, { color: colors.danger }]}>Sign Out</Text>
        </TouchableOpacity>
        <Text style={[styles.versionText, { color: colors.textMuted }]}>
          v{CONFIG.APP_VERSION}
        </Text>
      </View>
    </View>
  );
}

export default function DrawerLayout() {
  const colors = useThemeStore((state) => state.colors);
  const { width } = useWindowDimensions();
  const drawerWidth = Math.min(300, Math.round(width * 0.8));

  return (
    <Drawer
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerStyle: {
          backgroundColor: colors.background,
        },
        headerTintColor: colors.text,
        drawerActiveTintColor: colors.primary,
        drawerInactiveTintColor: colors.textSecondary,
        drawerActiveBackgroundColor: colors.primary + '15',
        drawerStyle: {
          backgroundColor: colors.background,
          width: drawerWidth,
        },
        headerShadowVisible: false,
      }}
    >
      <Drawer.Screen
        name="index"
        options={{
          title: 'Dashboard',
          drawerLabel: 'Dashboard',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="grid-outline" size={size} color={color ? String(color) : colors.text} />
          ),
        }}
      />
      <Drawer.Screen
        name="profile"
        options={{
          title: 'Profile',
          drawerLabel: 'Profile',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="person-outline" size={size} color={color ? String(color) : colors.text} />
          ),
        }}
      />
      <Drawer.Screen
        name="settings"
        options={{
          title: 'Settings',
          drawerLabel: 'Settings',
          drawerIcon: ({ color, size }) => (
            <Ionicons name="settings-outline" size={size} color={color ? String(color) : colors.text} />
          ),
        }}
      />
    </Drawer>
  );
}

const styles = StyleSheet.create({
  drawerContainer: {
    flex: 1,
  },
  scrollContainer: {
    paddingTop: 0,
  },
  userSection: {
    padding: 20,
    paddingTop: 36,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  avatarBadge: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  avatarInitials: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
  },
  userName: {
    fontSize: 17,
    fontWeight: '700',
  },
  userEmail: {
    fontSize: 13,
    marginTop: 2,
  },
  itemList: {
    paddingTop: 10,
  },
  shortcutSection: {
    marginTop: 16,
    paddingTop: 16,
    paddingHorizontal: 20,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  sectionHeading: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.8,
    marginBottom: 12,
  },
  shortcutRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  shortcutLabel: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 14,
  },
  footer: {
    padding: 20,
    borderTopWidth: StyleSheet.hairlineWidth,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoutText: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
  versionText: {
    fontSize: 12,
  },
});
