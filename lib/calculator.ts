import type { CalculatorKey, CalculatorState } from '@/types/calculator';

export const initialState: CalculatorState = {
  display: '0',
  operand: null,
  operator: null,
  startNew: false,
};

function enterDigit(state: CalculatorState, key: CalculatorKey): CalculatorState {
  if (state.startNew) {
    return { ...state, display: key === '.' ? '0.' : key, startNew: false };
  }
  if (key === '.') {
    return state.display.includes('.') ? state : { ...state, display: `${state.display}.` };
  }
  return { ...state, display: state.display === '0' ? key : state.display + key };
}

export function pressKey(state: CalculatorState, key: CalculatorKey): CalculatorState {
  if (/^[0-9.]$/.test(key)) return enterDigit(state, key);
  return state;
}
