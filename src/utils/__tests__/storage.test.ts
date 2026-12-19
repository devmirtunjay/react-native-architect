import AsyncStorage from '@react-native-async-storage/async-storage';
import { storage } from '../storage';

describe('storage utility', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
    jest.clearAllMocks();
  });

  it('sets and gets JSON values safely', async () => {
    const payload = { id: 'u1', name: 'Alice' };
    expect(await storage.set('user_key', payload)).toBe(true);
    expect(await storage.get<typeof payload>('user_key')).toEqual(payload);
  });

  it('returns null for missing keys or corrupted JSON', async () => {
    expect(await storage.get('missing_key')).toBeNull();

    await AsyncStorage.setItem('bad_json', '{not valid json');
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    expect(await storage.get('bad_json')).toBeNull();
    errorSpy.mockRestore();
  });

  it('removes and clears keys', async () => {
    await storage.set('k1', 'v1');
    await storage.set('k2', 'v2');

    expect(await storage.remove('k1')).toBe(true);
    expect(await storage.get('k1')).toBeNull();
    expect(await storage.get('k2')).toBe('v2');

    expect(await storage.clear()).toBe(true);
    expect(await storage.get('k2')).toBeNull();
  });
});
