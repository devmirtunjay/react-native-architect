import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuthStore } from '../auth-store';
import { CONFIG } from '@/constants/config';

describe('useAuthStore', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
    useAuthStore.setState({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: true,
    });
  });

  it('restores unauthenticated state when storage is empty', async () => {
    await useAuthStore.getState().restoreSession();
    const state = useAuthStore.getState();
    expect(state.isAuthenticated).toBe(false);
    expect(state.user).toBeNull();
    expect(state.token).toBeNull();
    expect(state.isLoading).toBe(false);
  });

  it('persists session on login and restores it on restoreSession', async () => {
    const user = { id: 'usr_1', name: 'Jane', email: 'jane@example.com' };
    await useAuthStore.getState().login('tok_123', user);

    expect(useAuthStore.getState().isAuthenticated).toBe(true);
    expect(useAuthStore.getState().token).toBe('tok_123');

    useAuthStore.setState({ user: null, token: null, isAuthenticated: false, isLoading: true });
    await useAuthStore.getState().restoreSession();

    expect(useAuthStore.getState().isAuthenticated).toBe(true);
    expect(useAuthStore.getState().user).toEqual(user);
    expect(useAuthStore.getState().token).toBe('tok_123');
  });

  it('updates user fields and clears session on logout', async () => {
    const user = { id: 'usr_1', name: 'Jane', email: 'jane@example.com' };
    await useAuthStore.getState().login('tok_123', user);

    useAuthStore.getState().updateUser({ name: 'Jane Updated' });
    expect(useAuthStore.getState().user?.name).toBe('Jane Updated');

    await useAuthStore.getState().logout();
    expect(useAuthStore.getState().isAuthenticated).toBe(false);
    expect(useAuthStore.getState().token).toBeNull();
    expect(await AsyncStorage.getItem(CONFIG.STORAGE_KEYS.AUTH_TOKEN)).toBeNull();
  });
});
