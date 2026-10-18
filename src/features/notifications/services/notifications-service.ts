import { apiClient } from '@/services/api-client';
import { ApiResponse } from '@/types/api';
import { AppNotification } from '../types';

export const notificationsService = {
  async getNotifications(): Promise<AppNotification[]> {
    try {
      const res = await apiClient.get<ApiResponse<AppNotification[]>>('/notifications');
      return res.data;
    } catch {
      // Mock demonstration notifications
      return [
        {
          id: 'notif_1',
          title: 'Welcome to React Native Architect!',
          message: 'Your clean enterprise architecture template is ready to deploy.',
          category: 'success',
          isRead: false,
          createdAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
        },
        {
          id: 'notif_2',
          title: 'New Security Update',
          message: 'Authentication interceptors and secure storage are properly configured.',
          category: 'info',
          isRead: false,
          createdAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
        },
        {
          id: 'notif_3',
          title: 'Drawer & Tab Navigation',
          message: 'Expo Router nested route groups are seamlessly linked.',
          category: 'info',
          isRead: true,
          createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
        },
      ];
    }
  },

  async markAsRead(notificationId: string): Promise<boolean> {
    try {
      await apiClient.patch(`/notifications/${notificationId}/read`);
      return true;
    } catch {
      return true;
    }
  },

  async markAllAsRead(): Promise<boolean> {
    try {
      await apiClient.post('/notifications/read-all');
      return true;
    } catch {
      return true;
    }
  },
};
