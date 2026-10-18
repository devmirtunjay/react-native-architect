import { useState, useEffect } from 'react';

/**
 * Hook to track online/offline connectivity status
 */
export function useNetwork() {
  const [isConnected, setIsConnected] = useState<boolean>(true);

  useEffect(() => {
    // In web / React Native, track window online/offline when available
    const handleOnline = () => setIsConnected(true);
    const handleOffline = () => setIsConnected(false);

    if (typeof window !== 'undefined' && window.addEventListener) {
      window.addEventListener('online', handleOnline);
      window.addEventListener('offline', handleOffline);
    }

    return () => {
      if (typeof window !== 'undefined' && window.removeEventListener) {
        window.removeEventListener('online', handleOnline);
        window.removeEventListener('offline', handleOffline);
      }
    };
  }, []);

  return { isConnected };
}
