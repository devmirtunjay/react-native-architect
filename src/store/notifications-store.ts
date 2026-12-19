import { create } from 'zustand';
import { notificationsService } from '@/features/notifications/services/notifications-service';
import { AppNotification } from '@/features/notifications/types';

interface NotificationsState {
  notifications: AppNotification[];
  isLoading: boolean;
  error: string | null;
  hasFetched: boolean;
  fetchNotifications: () => Promise<void>;
  markAsRead: (id: string) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  addNotification: (notification: AppNotification) => void;
}

export const useNotificationsStore = create<NotificationsState>((set) => ({
  notifications: [],
  isLoading: false,
  error: null,
  hasFetched: false,

  fetchNotifications: async () => {
    set({ isLoading: true, error: null });
    try {
      const data = await notificationsService.getNotifications();
      set({ notifications: data, isLoading: false, hasFetched: true });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Failed to load notifications';
      set({ error: msg, isLoading: false, hasFetched: true });
    }
  },

  markAsRead: async (id: string) => {
    try {
      await notificationsService.markAsRead(id);
      set((state) => ({
        notifications: state.notifications.map((n) =>
          n.id === id ? { ...n, isRead: true } : n
        ),
      }));
    } catch (err) {
      console.error('Error marking as read:', err);
    }
  },

  markAllAsRead: async () => {
    try {
      await notificationsService.markAllAsRead();
      set((state) => ({
        notifications: state.notifications.map((n) => ({ ...n, isRead: true })),
      }));
    } catch (err) {
      console.error('Error marking all as read:', err);
    }
  },

  addNotification: (notification: AppNotification) => {
    set((state) => {
      if (state.notifications.some((n) => n.id === notification.id)) {
        return state;
      }
      return { notifications: [notification, ...state.notifications] };
    });
  },
}));
