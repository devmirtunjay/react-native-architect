import { renderHook, act } from '@testing-library/react-native';
import { useDebounce } from '../use-debounce';

describe('useDebounce', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('updates debounced value only after delay elapses', async () => {
    const { result, rerender } = await renderHook(
      ({ value, delay }: { value: string; delay: number }) => useDebounce(value, delay),
      { initialProps: { value: 'initial', delay: 300 } }
    );

    expect(result.current).toBe('initial');

    await rerender({ value: 'updated', delay: 300 });
    expect(result.current).toBe('initial');

    await act(async () => {
      jest.advanceTimersByTime(299);
    });
    expect(result.current).toBe('initial');

    await act(async () => {
      jest.advanceTimersByTime(1);
    });
    expect(result.current).toBe('updated');
  });
});
