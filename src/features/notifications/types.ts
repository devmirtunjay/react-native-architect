export type NotificationCategory = 'info' | 'success' | 'warning' | 'alert';

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  category: NotificationCategory;
  isRead: boolean;
  createdAt: string;
  actionUrl?: string;
}
