import type { CalculatorKey, CalculatorState, KeypadButton, Operator } from '@/types/calculator';

// Laid out row by row for a 4-column grid.
export const KEYPAD: KeypadButton[] = [
  { key: '7', label: 'Seven' },
  { key: '8', label: 'Eight' },
  { key: '9', label: 'Nine' },
  { key: '/', label: 'Divide' },
  { key: '4', label: 'Four' },
  { key: '5', label: 'Five' },
  { key: '6', label: 'Six' },
  { key: 'x', label: 'Multiply' },
  { key: '1', label: 'One' },
  { key: '2', label: 'Two' },
  { key: '3', label: 'Three' },
  { key: '-', label: 'Subtract' },
  { key: '0', label: 'Zero' },
  { key: '.', label: 'Decimal point' },
  { key: '=', label: 'Equals' },
  { key: '+', label: 'Add' },
  { key: 'C', label: 'Clear' },
];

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

export const ERROR_DISPLAY = 'Error';

const errorState: CalculatorState = {
  display: ERROR_DISPLAY,
  operand: null,
  operator: null,
  startNew: true,
};

const OPERATORS: readonly string[] = ['+', '-', 'x', '/'];

function isOperator(key: CalculatorKey): key is Operator {
  return OPERATORS.includes(key);
}

function calculate(left: number, operator: Operator, right: number): number {
  switch (operator) {
    case '+':
      return left + right;
    case '-':
      return left - right;
    case 'x':
      return left * right;
    case '/':
      return left / right;
  }
}

// Round to 12 significant digits to hide floating-point noise (0.1 + 0.2).
function formatNumber(value: number): string {
  return String(parseFloat(value.toPrecision(12)));
}

function applyOperator(state: CalculatorState, operator: Operator): CalculatorState {
  if (state.display === ERROR_DISPLAY) return state;
  if (state.operator !== null && state.startNew) {
    return { ...state, operator };
  }
  const value = Number(state.display);
  if (state.operator === null || state.operand === null) {
    return { ...state, operand: value, operator, startNew: true };
  }
  const result = calculate(state.operand, state.operator, value);
  if (!Number.isFinite(result)) return errorState;
  return { display: formatNumber(result), operand: result, operator, startNew: true };
}

function evaluate(state: CalculatorState): CalculatorState {
  if (state.operator === null || state.operand === null) return state;
  const result = calculate(state.operand, state.operator, Number(state.display));
  if (!Number.isFinite(result)) return errorState;
  return { display: formatNumber(result), operand: null, operator: null, startNew: true };
}

export function pressKey(state: CalculatorState, key: CalculatorKey): CalculatorState {
  if (key === 'C') return initialState;
  if (isOperator(key)) return applyOperator(state, key);
  if (key === '=') return evaluate(state);
  if (/^[0-9.]$/.test(key)) return enterDigit(state, key);
  return state;
}
