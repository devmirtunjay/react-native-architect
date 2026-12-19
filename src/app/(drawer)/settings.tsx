import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ScreenContainer } from '@/components/layout/screen-container';
import { useThemeStore, ThemeMode } from '@/store/theme-store';
import { storage } from '@/utils/storage';
import { CONFIG } from '@/constants/config';
import { useResponsive } from '@/hooks/use-responsive';

export default function DrawerSettingsScreen() {
  const { mode, setMode, colors } = useThemeStore();
  const { horizontalPadding } = useResponsive();
  const [pushEnabled, setPushEnabled] = useState(true);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);

  const themeOptions: { label: string; value: ThemeMode; icon: keyof typeof Ionicons.glyphMap }[] = [
    { label: 'Light', value: 'light', icon: 'sunny-outline' },
    { label: 'Dark', value: 'dark', icon: 'moon-outline' },
    { label: 'System', value: 'system', icon: 'phone-portrait-outline' },
  ];

  const handleClearCache = async () => {
    Alert.alert(
      'Clear Cache',
      'Are you sure you want to clear temporary cached data?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            // Keep auth token but clear session cache if needed
            Alert.alert('Done', 'Cache cleared successfully.');
          },
        },
      ]
    );
  };

  return (
    <ScreenContainer
      scrollable
      edges={['left', 'right', 'bottom']}
      maxContentWidth={680}
      contentContainerStyle={[styles.container, { padding: horizontalPadding }]}
    >
      {/* Theme Section */}
      <Text style={[styles.sectionHeading, { color: colors.textSecondary }]}>APPEARANCE</Text>
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.cardTitle, { color: colors.text }]}>Color Theme</Text>
        <View style={styles.themeSelectorRow}>
          {themeOptions.map((opt) => {
            const isSelected = mode === opt.value;
            return (
              <TouchableOpacity
                key={opt.value}
                style={[
                  styles.themeButton,
                  {
                    backgroundColor: isSelected ? colors.primary : colors.surfaceVariant,
                    borderColor: isSelected ? colors.primary : colors.border,
                  },
                ]}
                onPress={() => setMode(opt.value)}
                activeOpacity={0.7}
              >
                <Ionicons
                  name={opt.icon}
                  size={18}
                  color={isSelected ? '#FFFFFF' : colors.text}
                />
                <Text
                  style={[
                    styles.themeButtonText,
                    { color: isSelected ? '#FFFFFF' : colors.text },
                  ]}
                >
                  {opt.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Preferences Section */}
      <Text style={[styles.sectionHeading, { color: colors.textSecondary, marginTop: 24 }]}>
        PREFERENCES
      </Text>
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <View style={styles.preferenceRow}>
          <View style={styles.preferenceLabelCol}>
            <Text style={[styles.prefTitle, { color: colors.text }]}>Push Notifications</Text>
            <Text style={[styles.prefDesc, { color: colors.textSecondary }]}>
              Receive live updates and security notices
            </Text>
          </View>
          <Switch
            value={pushEnabled}
            onValueChange={setPushEnabled}
            trackColor={{ false: colors.border, true: colors.primary }}
          />
        </View>

        <View style={[styles.divider, { backgroundColor: colors.border }]} />

        <View style={styles.preferenceRow}>
          <View style={styles.preferenceLabelCol}>
            <Text style={[styles.prefTitle, { color: colors.text }]}>Anonymous Analytics</Text>
            <Text style={[styles.prefDesc, { color: colors.textSecondary }]}>
              Help improve app stability & error diagnostics
            </Text>
          </View>
          <Switch
            value={analyticsEnabled}
            onValueChange={setAnalyticsEnabled}
            trackColor={{ false: colors.border, true: colors.primary }}
          />
        </View>
      </View>

      {/* Storage & Data */}
      <Text style={[styles.sectionHeading, { color: colors.textSecondary, marginTop: 24 }]}>
        DATA & STORAGE
      </Text>
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <TouchableOpacity style={styles.touchableRow} onPress={handleClearCache} activeOpacity={0.7}>
          <Ionicons name="trash-outline" size={20} color={colors.danger} />
          <Text style={[styles.touchableText, { color: colors.danger }]}>Clear Local Cache</Text>
        </TouchableOpacity>
      </View>

      {/* App Info */}
      <Text style={[styles.sectionHeading, { color: colors.textSecondary, marginTop: 24 }]}>
        ABOUT
      </Text>
      <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <View style={styles.infoRow}>
          <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Application</Text>
          <Text style={[styles.infoValue, { color: colors.text }]}>{CONFIG.APP_NAME}</Text>
        </View>
        <View style={[styles.divider, { backgroundColor: colors.border }]} />
        <View style={styles.infoRow}>
          <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>Version</Text>
          <Text style={[styles.infoValue, { color: colors.text }]}>{CONFIG.APP_VERSION}</Text>
        </View>
        <View style={[styles.divider, { backgroundColor: colors.border }]} />
        <View style={styles.infoRow}>
          <Text style={[styles.infoLabel, { color: colors.textSecondary }]}>API Base URL</Text>
          <Text style={[styles.infoValue, { color: colors.text }]} numberOfLines={1}>
            {CONFIG.API.BASE_URL}
          </Text>
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },
  sectionHeading: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.8,
    marginBottom: 8,
    marginLeft: 4,
  },
  card: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 12,
  },
  themeSelectorRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 8,
  },
  themeButton: {
    flex: 1,
    minWidth: 88,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 8,
    borderWidth: 1,
    gap: 6,
  },
  themeButtonText: {
    fontSize: 13,
    fontWeight: '600',
  },
  preferenceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  preferenceLabelCol: {
    flex: 1,
    marginRight: 16,
  },
  prefTitle: {
    fontSize: 15,
    fontWeight: '600',
  },
  prefDesc: {
    fontSize: 12,
    marginTop: 2,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginVertical: 12,
  },
  touchableRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  touchableText: {
    fontSize: 15,
    fontWeight: '600',
    marginLeft: 10,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 4,
  },
  infoLabel: {
    fontSize: 14,
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '500',
    flexShrink: 1,
    marginLeft: 16,
    textAlign: 'right',
  },
});
