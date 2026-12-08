export type Operator = '+' | '-' | 'x' | '/';

export type Digit = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9';

export type CalculatorKey = Digit | '.' | Operator | '=' | 'C';

export interface CalculatorState {
  display: string;
  operand: number | null;
  operator: Operator | null;
  startNew: boolean;
}

export interface KeypadButton {
  key: CalculatorKey;
  label: string;
}
