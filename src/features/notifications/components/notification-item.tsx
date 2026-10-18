import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useThemeStore } from '@/store/theme-store';
import { formatters } from '@/utils/formatters';
import { AppNotification, NotificationCategory } from '../types';

export interface NotificationItemProps {
  notification: AppNotification;
  onPress?: (notification: AppNotification) => void;
}

export const NotificationItem: React.FC<NotificationItemProps> = ({
  notification,
  onPress,
}) => {
  const colors = useThemeStore((state) => state.colors);

  const getCategoryIcon = (category: NotificationCategory): { name: keyof typeof Ionicons.glyphMap; color: string } => {
    switch (category) {
      case 'success':
        return { name: 'checkmark-circle-outline', color: colors.success };
      case 'warning':
        return { name: 'warning-outline', color: colors.warning };
      case 'alert':
        return { name: 'alert-circle-outline', color: colors.danger };
      case 'info':
      default:
        return { name: 'information-circle-outline', color: colors.primary };
    }
  };

  const iconInfo = getCategoryIcon(notification.category);

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => onPress?.(notification)}
      style={[
        styles.container,
        {
          backgroundColor: notification.isRead ? colors.card : colors.surfaceVariant,
          borderColor: colors.border,
        },
      ]}
    >
      <View style={[styles.iconWrapper, { backgroundColor: iconInfo.color + '18' }]}>
        <Ionicons name={iconInfo.name} size={22} color={iconInfo.color} />
      </View>

      <View style={styles.contentCol}>
        <View style={styles.topRow}>
          <Text
            style={[
              styles.title,
              { color: colors.text, fontWeight: notification.isRead ? '500' : '700' },
            ]}
            numberOfLines={1}
          >
            {notification.title}
          </Text>
          {!notification.isRead && (
            <View style={[styles.unreadDot, { backgroundColor: colors.primary }]} />
          )}
        </View>

        <Text
          style={[styles.message, { color: colors.textSecondary }]}
          numberOfLines={2}
        >
          {notification.message}
        </Text>

        <Text style={[styles.timestamp, { color: colors.textMuted }]}>
          {formatters.formatTimeAgo(notification.createdAt)}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 10,
  },
  iconWrapper: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  contentCol: {
    flex: 1,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 15,
    flex: 1,
    marginRight: 8,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  message: {
    fontSize: 13,
    marginTop: 4,
    lineHeight: 18,
  },
  timestamp: {
    fontSize: 11,
    marginTop: 6,
  },
});
