import { create } from 'zustand';
import { storage } from '@/utils/storage';
import { CONFIG } from '@/constants/config';

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  role?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (token: string, user: User) => Promise<void>;
  logout: () => Promise<void>;
  restoreSession: () => Promise<void>;
  updateUser: (user: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isLoading: true,

  restoreSession: async () => {
    try {
      const token = await storage.get<string>(CONFIG.STORAGE_KEYS.AUTH_TOKEN);
      const user = await storage.get<User>(CONFIG.STORAGE_KEYS.USER_PROFILE);

      if (token && user) {
        set({ token, user, isAuthenticated: true, isLoading: false });
      } else {
        set({ token: null, user: null, isAuthenticated: false, isLoading: false });
      }
    } catch {
      set({ token: null, user: null, isAuthenticated: false, isLoading: false });
    }
  },

  login: async (token: string, user: User) => {
    await storage.set(CONFIG.STORAGE_KEYS.AUTH_TOKEN, token);
    await storage.set(CONFIG.STORAGE_KEYS.USER_PROFILE, user);
    set({ token, user, isAuthenticated: true, isLoading: false });
  },

  logout: async () => {
    await storage.remove(CONFIG.STORAGE_KEYS.AUTH_TOKEN);
    await storage.remove(CONFIG.STORAGE_KEYS.USER_PROFILE);
    set({ token: null, user: null, isAuthenticated: false, isLoading: false });
  },

  updateUser: (updatedUser: Partial<User>) => {
    const currentUser = get().user;
    if (currentUser) {
      const newUser = { ...currentUser, ...updatedUser };
      storage.set(CONFIG.STORAGE_KEYS.USER_PROFILE, newUser);
      set({ user: newUser });
    }
  },
}));
