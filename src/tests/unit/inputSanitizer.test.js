import { describe, it, expect } from 'vitest';
import { 
  sanitizeString, 
  sanitizeNumber, 
  sanitizeDate, 
  validateActivityPayload, 
  validateProfilePayload,
  validateChatInput,
  validateSearchInput
} from '../../utils/inputSanitizer';

describe('Input Sanitizer Utility', () => {
  it('strips HTML tags and script elements', () => {
    const dirty = '<script>alert("XSS")</script><div>Hello World</div>';
    const clean = sanitizeString(dirty);
    expect(clean).not.toContain('<script>');
    expect(clean).not.toContain('<div>');
    expect(clean).toContain('Hello World');
  });

  it('escapes special HTML characters', () => {
    const dirty = 'John & "Jane"';
    const clean = sanitizeString(dirty);
    expect(clean).toBe('John &amp; &quot;Jane&quot;');
  });

  it('handles non-string inputs safely', () => {
    expect(sanitizeString(null)).toBe('');
    expect(sanitizeString(undefined)).toBe('');
    expect(sanitizeString(123)).toBe('');
  });

  it('parses numbers safely and filters negatives', () => {
    expect(sanitizeNumber('123.45')).toBe(123.45);
    expect(sanitizeNumber('-50')).toBe(0); // Clamped at 0 for carbon activities
    expect(sanitizeNumber('not-a-number', 10)).toBe(10); // Fallback
    expect(sanitizeNumber(null, 5)).toBe(5);
  });

  it('validates dates correctly', () => {
    expect(sanitizeDate('2026-06-01')).toBe('2026-06-01');
    const fallback = sanitizeDate('invalid-date');
    const today = new Date().toISOString().split('T')[0];
    expect(fallback).toBe(today);
  });

  describe('validateActivityPayload', () => {
    it('validates correct activity payload objects', () => {
      const payload = {
        category: 'transport',
        type: 'car_petrol',
        quantity: 50,
        date: '2026-06-17',
        notes: 'Commute'
      };
      const result = validateActivityPayload(payload);
      expect(result.valid).toBe(true);
      expect(result.sanitized.quantity).toBe(50);
      expect(result.sanitized.notes).toBe('Commute');
    });

    it('rejects invalid categories', () => {
      const payload = {
        category: 'space_travel',
        type: 'rocket',
        quantity: 10
      };
      const result = validateActivityPayload(payload);
      expect(result.valid).toBe(false);
      expect(result.error).toBe('Invalid activity category.');
    });

    it('rejects zero or negative quantities', () => {
      const payload = {
        category: 'food',
        type: 'beef',
        quantity: -2
      };
      const result = validateActivityPayload(payload);
      expect(result.valid).toBe(false);
      expect(result.error).toBe('Quantity must be a positive number.');
    });
  });

  describe('validateProfilePayload', () => {
    it('validates valid profile settings', () => {
      const payload = { name: 'Eco Champion', target: 500 };
      const result = validateProfilePayload(payload);
      expect(result.valid).toBe(true);
      expect(result.sanitized.name).toBe('Eco Champion');
      expect(result.sanitized.target).toBe(500);
    });

    it('rejects empty profile names', () => {
      const payload = { name: '', target: 400 };
      const result = validateProfilePayload(payload);
      expect(result.valid).toBe(false);
      expect(result.error).toContain('cannot be empty');
    });

    it('rejects target budgets outside range limits', () => {
      const resultLow = validateProfilePayload({ name: 'Explorer', target: 10 });
      const resultHigh = validateProfilePayload({ name: 'Explorer', target: 10000 });
      expect(resultLow.valid).toBe(false);
      expect(resultHigh.valid).toBe(false);
      expect(resultLow.error).toContain('between 50 and 5000');
    });
  });

  describe('validateChatInput', () => {
    it('trims and sanitizes coach chat inputs', () => {
      const raw = '  How do I reduce my emissions? <script>hack</script>  ';
      const clean = validateChatInput(raw);
      expect(clean).toBe('How do I reduce my emissions?');
    });

    it('handles maximum length constraints', () => {
      const longInput = 'a'.repeat(300);
      const clean = validateChatInput(longInput);
      expect(clean.length).toBe(150); // truncated to 150
    });
  });

  describe('validateSearchInput', () => {
    it('sanitizes and truncates search queries', () => {
      const raw = '  transport  ';
      const clean = validateSearchInput(raw);
      expect(clean).toBe('transport');
    });
  });
});
