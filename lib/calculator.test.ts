import { describe, expect, it } from 'vitest';
import { initialState, KEYPAD, pressKey } from '@/lib/calculator';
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

describe('operators and equals', () => {
  it.each<[CalculatorKey[], string]>([
    [['7', '+', '5', '='], '12'],
    [['7', '-', '5', '='], '2'],
    [['7', 'x', '5', '='], '35'],
    [['7', '/', '2', '='], '3.5'],
    [['0', '.', '1', '+', '0', '.', '2', '='], '0.3'],
  ])('%j shows %s', (keys, expected) => {
    expect(pressAll(keys).display).toBe(expected);
  });

  it('chains operators left to right', () => {
    expect(pressAll(['2', '+', '3', 'x', '4', '=']).display).toBe('20');
  });

  it('replaces the pending operator when pressed twice', () => {
    expect(pressAll(['7', '+', 'x', '5', '=']).display).toBe('35');
  });

  it('leaves the display unchanged on = without a pending operator', () => {
    expect(pressAll(['4', '2', '=']).display).toBe('42');
  });

  it('starts a new number when a digit follows a result', () => {
    const state = pressAll(['7', '+', '5', '=', '3']);
    expect(state.display).toBe('3');
    expect(state.operator).toBeNull();
  });
});

describe('divide by zero', () => {
  it('shows Error when dividing by zero', () => {
    expect(pressAll(['7', '/', '0', '=']).display).toBe('Error');
  });

  it('shows Error when a chained operator divides by zero', () => {
    expect(pressAll(['7', '/', '0', '+']).display).toBe('Error');
  });

  it('starts a fresh calculation on the next digit after Error', () => {
    const state = pressAll(['7', '/', '0', '=', '3']);
    expect(state).toEqual({ ...initialState, display: '3' });
    expect(pressAll(['+', '2', '='], state).display).toBe('5');
  });

  it('ignores operators and = while showing Error', () => {
    expect(pressAll(['7', '/', '0', '=', '+', '=']).display).toBe('Error');
  });
});

describe('clear', () => {
  it.each<[string, CalculatorKey[]]>([
    ['mid-entry', ['1', '2', '.', '5']],
    ['with a pending operator', ['7', '+', '5']],
    ['after a result', ['7', 'x', '5', '=']],
    ['after Error', ['7', '/', '0', '=']],
  ])('resets to 0 %s', (_name, keys) => {
    expect(pressAll([...keys, 'C'])).toEqual(initialState);
  });

  it('leaves no pending operand after clearing', () => {
    expect(pressAll(['7', '+', '5', 'C', '3', '=']).display).toBe('3');
  });
});

describe('keypad definition', () => {
  const expectedKeys: CalculatorKey[] = [
    '0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '+', '-', 'x', '/', '=', 'C',
  ];

  it('contains every calculator key exactly once', () => {
    const keys = KEYPAD.map((button) => button.key);
    expect([...keys].sort()).toEqual([...expectedKeys].sort());
  });

  it('gives every key a non-empty accessible label', () => {
    for (const button of KEYPAD) {
      expect(button.label.trim()).not.toBe('');
    }
  });
});
