import { useEffect } from 'react';
import { socketService } from '@/services/socket';
import { useNotificationsStore } from '@/store/notifications-store';
import { AppNotification } from '../types';

let activeSocketSubscribers = 0;
let unsubscribeSocket: (() => void) | null = null;

export function useNotifications() {
  const notifications = useNotificationsStore((state) => state.notifications);
  const isLoading = useNotificationsStore((state) => state.isLoading);
  const error = useNotificationsStore((state) => state.error);
  const hasFetched = useNotificationsStore((state) => state.hasFetched);
  const fetchNotifications = useNotificationsStore((state) => state.fetchNotifications);
  const markAsRead = useNotificationsStore((state) => state.markAsRead);
  const markAllAsRead = useNotificationsStore((state) => state.markAllAsRead);
  const addNotification = useNotificationsStore((state) => state.addNotification);

  useEffect(() => {
    if (!hasFetched && !isLoading) {
      fetchNotifications();
    }
  }, [hasFetched, isLoading, fetchNotifications]);

  // Real-time socket listener shared across consumers
  useEffect(() => {
    activeSocketSubscribers += 1;
    if (activeSocketSubscribers === 1) {
      unsubscribeSocket = socketService.subscribe('new_notification', (data) => {
        const newNotif = data as AppNotification;
        if (newNotif && newNotif.id) {
          addNotification(newNotif);
        }
      });
    }

    return () => {
      activeSocketSubscribers -= 1;
      if (activeSocketSubscribers <= 0) {
        activeSocketSubscribers = 0;
        unsubscribeSocket?.();
        unsubscribeSocket = null;
      }
    };
  }, [addNotification]);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return {
    notifications,
    unreadCount,
    isLoading,
    error,
    refresh: fetchNotifications,
    markAsRead,
    markAllAsRead,
  };
}
