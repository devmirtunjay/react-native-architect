import { formatters } from '../formatters';

describe('formatters', () => {
  describe('formatDate', () => {
    it('formats valid date inputs', () => {
      const formatted = formatters.formatDate('2025-01-15T12:00:00.000Z');
      expect(formatted).toContain('2025');
      expect(formatted).toContain('Jan');
    });

    it('returns empty string for invalid date', () => {
      expect(formatters.formatDate('not-a-date')).toBe('');
    });
  });

  describe('formatTimeAgo', () => {
    beforeEach(() => {
      jest.useFakeTimers();
      jest.setSystemTime(new Date('2026-06-01T12:00:00.000Z'));
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    it('formats seconds, minutes, hours, days, and older dates', () => {
      const now = Date.now();
      expect(formatters.formatTimeAgo(now - 10 * 1000)).toBe('just now');
      expect(formatters.formatTimeAgo(now - 5 * 60 * 1000)).toBe('5m ago');
      expect(formatters.formatTimeAgo(now - 3 * 60 * 60 * 1000)).toBe('3h ago');
      expect(formatters.formatTimeAgo(now - 2 * 24 * 60 * 60 * 1000)).toBe('2d ago');
      expect(formatters.formatTimeAgo(now - 14 * 24 * 60 * 60 * 1000)).toContain('2026');
    });
  });

  describe('capitalize', () => {
    it('capitalizes first character and handles empty string', () => {
      expect(formatters.capitalize('architect')).toBe('Architect');
      expect(formatters.capitalize('')).toBe('');
    });
  });
});
