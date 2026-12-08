import { describe, expect, it } from 'vitest';
import { initialState, pressKey } from '@/lib/calculator';
import type { CalculatorKey, CalculatorState } from '@/types/calculator';

function pressAll(keys: CalculatorKey[], state: CalculatorState = initialState): CalculatorState {
  return keys.reduce(pressKey, state);
}

describe('digit and decimal entry', () => {
  it('starts with display 0', () => {
    expect(initialState.display).toBe('0');
  });

  it('enters 1, 2, ., 5 as 12.5', () => {
    expect(pressAll(['1', '2', '.', '5']).display).toBe('12.5');
  });

  it('ignores a second decimal point in the same number', () => {
    expect(pressAll(['1', '2', '.', '5', '.']).display).toBe('12.5');
  });

  it('drops leading zeros', () => {
    expect(pressAll(['0', '0', '7']).display).toBe('7');
  });

  it('keeps the zero when a number starts with a decimal point', () => {
    expect(pressAll(['.', '5']).display).toBe('0.5');
  });
});
