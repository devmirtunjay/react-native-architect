/**
 * Application-wide configuration and environment variables.
 */

export const CONFIG = {
  APP_NAME: 'React Native Architect',
  APP_VERSION: '1.0.0',
  API: {
    BASE_URL: process.env.EXPO_PUBLIC_API_URL || 'https://api.example.com/v1',
    TIMEOUT_MS: 15000,
    RETRY_COUNT: 3,
  },
  SOCKET: {
    URL: process.env.EXPO_PUBLIC_SOCKET_URL || 'wss://socket.example.com',
    RECONNECT_INTERVAL_MS: 3000,
    MAX_RECONNECT_ATTEMPTS: 5,
  },
  STORAGE_KEYS: {
    AUTH_TOKEN: 'app_auth_token',
    REFRESH_TOKEN: 'app_refresh_token',
    USER_PROFILE: 'app_user_profile',
    THEME_PREFERENCE: 'app_theme_preference',
  },
  PAGINATION: {
    DEFAULT_PAGE_SIZE: 20,
  },
} as const;
