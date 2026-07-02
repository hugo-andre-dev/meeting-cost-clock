import { describe, expect, it } from 'vitest';
import {
  costForDuration,
  costPerSecond,
  formatCurrency,
  formatDuration,
  validateSetup,
} from './cost';

describe('costPerSecond', () => {
  it('computes the blended per-second burn rate', () => {
    expect(costPerSecond({ attendees: 6, hourlyRate: 60 })).toBeCloseTo(0.1);
  });
});

describe('costForDuration', () => {
  it('scales linearly with elapsed time', () => {
    const input = { attendees: 6, hourlyRate: 60 };
    expect(costForDuration(input, 3600)).toBeCloseTo(360);
    expect(costForDuration(input, 60)).toBeCloseTo(6);
  });

  it('returns 0 for no elapsed time', () => {
    expect(costForDuration({ attendees: 4, hourlyRate: 100 }, 0)).toBe(0);
  });
});

describe('formatCurrency', () => {
  it('formats as USD', () => {
    expect(formatCurrency(1234.5)).toBe('$1,234.50');
  });
});

describe('formatDuration', () => {
  it('formats sub-hour durations as mm:ss', () => {
    expect(formatDuration(65)).toBe('01:05');
  });

  it('formats hour-plus durations as hh:mm:ss', () => {
    expect(formatDuration(3661)).toBe('01:01:01');
  });

  it('clamps negative input to 0', () => {
    expect(formatDuration(-5)).toBe('00:00');
  });
});

describe('validateSetup', () => {
  it('rejects zero or fewer attendees', () => {
    expect(validateSetup(0, 60).valid).toBe(false);
  });

  it('rejects non-positive hourly rate', () => {
    expect(validateSetup(5, 0).valid).toBe(false);
  });

  it('accepts valid input', () => {
    expect(validateSetup(5, 60)).toEqual({ valid: true });
  });
});
