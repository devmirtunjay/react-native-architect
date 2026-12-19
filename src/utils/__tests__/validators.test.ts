import { validators } from '../validators';

describe('validators', () => {
  describe('isValidEmail', () => {
    it('accepts valid email addresses', () => {
      expect(validators.isValidEmail('user@example.com')).toBe(true);
      expect(validators.isValidEmail('  jane.doe+1@sub.domain.dev  ')).toBe(true);
    });

    it('rejects invalid email addresses', () => {
      expect(validators.isValidEmail('')).toBe(false);
      expect(validators.isValidEmail('invalid-email')).toBe(false);
      expect(validators.isValidEmail('user@')).toBe(false);
      expect(validators.isValidEmail('@domain.com')).toBe(false);
    });
  });

  describe('isValidPassword', () => {
    it('rejects passwords shorter than 6 characters', () => {
      expect(validators.isValidPassword('')).toEqual({
        isValid: false,
        message: 'Password must be at least 6 characters long.',
      });
      expect(validators.isValidPassword('12345').isValid).toBe(false);
    });

    it('accepts passwords with 6 or more characters', () => {
      expect(validators.isValidPassword('123456')).toEqual({ isValid: true });
      expect(validators.isValidPassword('secretPassword!')).toEqual({ isValid: true });
    });
  });

  describe('isNotEmpty', () => {
    it('returns false for empty or whitespace-only strings', () => {
      expect(validators.isNotEmpty('')).toBe(false);
      expect(validators.isNotEmpty('   \t\n ')).toBe(false);
    });

    it('returns true for non-empty trimmed strings', () => {
      expect(validators.isNotEmpty('hello')).toBe(true);
      expect(validators.isNotEmpty('  a  ')).toBe(true);
    });
  });
});
