import { renderHook, act, waitFor } from '@testing-library/react-native';
import { useNotifications } from '../hooks/use-notifications';
import { useNotificationsStore } from '@/store/notifications-store';

describe('useNotifications shared state', () => {
  beforeEach(() => {
    useNotificationsStore.setState({
      notifications: [],
      isLoading: false,
      error: null,
      hasFetched: false,
    });
  });

  it('syncs unreadCount across multiple hook consumers when marking read', async () => {
    const tabLayout = await renderHook(() => useNotifications());
    const notifScreen = await renderHook(() => useNotifications());

    await waitFor(() => {
      expect(tabLayout.result.current.unreadCount).toBe(2);
      expect(notifScreen.result.current.notifications.length).toBe(3);
    });

    await act(async () => {
      await notifScreen.result.current.markAsRead('notif_1');
    });
    expect(tabLayout.result.current.unreadCount).toBe(1);

    await act(async () => {
      await notifScreen.result.current.markAllAsRead();
    });
    expect(tabLayout.result.current.unreadCount).toBe(0);
    expect(notifScreen.result.current.unreadCount).toBe(0);
  });
});
