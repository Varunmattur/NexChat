# Implementation Plan: Simple calculator

**Run**: br-a5d55bec · **Branch**: `buildroom/br-a5d55bec-simple-calculator` · **Date**: 2026-12-09
**Spec**: [spec.md](spec.md) (spec-v2, AC-1 to AC-5)

## Summary

Add a standalone calculator page at `/calculator`. All calculation logic lives in a pure reducer
`pressKey(state, key)` in `lib/calculator.ts` (plus a `KEYPAD` definition), unit-tested with Vitest.
`components/calculator/Calculator.tsx` drives the reducer with `useReducer` and renders a display and a
keypad of `components/ui/button` buttons; `app/calculator/page.tsx` renders the component.

## Technical Context

- **Language/Version**: TypeScript (strict), React, Next.js 13.5 app router
- **Primary Dependencies**: existing Tailwind + shadcn/ui `Button`; **new dev dependency: `vitest` (^1.6)**
- **Storage**: none (client-side state only, no persistence, no personal data)
- **Testing**: Vitest unit tests on `lib/calculator.ts` (`npm test` → `vitest run`); UI verified by build/lint/typecheck
- **Target Platform**: browser (Next.js client component)
- **Constraints**: no operator precedence (left-to-right), results rounded to 12 significant digits

## Constitution Check

No `.specify/memory/constitution.md` or `AGENTS.md` in the repo; Build Room rules and repo conventions apply.

| Gate | Status |
| --- | --- |
| Small slice (≤5 ACs, ≤8 tasks, ~10 files) | PASS: 5 ACs, 8 tasks, 8 changed files (+ lockfile) |
| New dependency justified and approved | PASS: Vitest, approved by user (scope answer 5a), dev-only |
| Test first, every AC has a test | PASS: AC-1..AC-5 unit-tested; AC-5 page also verified by build |
| Follow repo conventions | PASS: `components/<area>/PascalName.tsx`, `types/<area>.ts`, `lib/`, `'use client'`, `interface <Name>Props`, Tailwind tokens, `cn()` |
| Security / data | PASS: no input from network, no secrets, no personal data; display is text-rendered by React (no HTML injection) |

## Design

### types/calculator.ts

```ts
export type Operator = '+' | '-' | 'x' | '/';
export type Digit = '0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9';
export type CalculatorKey = Digit | '.' | Operator | '=' | 'C';
export interface CalculatorState {
  display: string;          // current entry, result or 'Error'
  operand: number | null;   // stored left operand
  operator: Operator | null;
  startNew: boolean;        // next digit starts a new number
}
export interface KeypadKey { key: CalculatorKey; label: string; }
```

### lib/calculator.ts (pure, no React)

- `initialState: CalculatorState` → `{ display: '0', operand: null, operator: null, startNew: true }`
- `calculate(a, op, b): number | null` → `null` when `op === '/' && b === 0`
- `formatNumber(n): string` → `String(parseFloat(n.toPrecision(12)))` (removes float noise, FR-007)
- `pressKey(state, key): CalculatorState`
  - digit: if `display === 'Error'` → fresh state then digit; if `startNew` or display `'0'` → replace; else append
  - `.`: ignored if current number already contains `.`; on `startNew` → `'0.'`
  - operator: if a pending operator and not `startNew` → evaluate left-to-right first; if `startNew` → just replace operator
  - `=`: no pending operator → unchanged; otherwise evaluate; divide by zero → `display: 'Error'`, operand/operator cleared
  - `C`: return `initialState`
- `KEYPAD: readonly KeypadKey[]` → 0-9, `.`, `+`, `-`, `x`, `/`, `=`, `C` with labels such as
  `'7'`, `'Decimal point'`, `'Add'`, `'Subtract'`, `'Multiply'`, `'Divide'`, `'Equals'`, `'Clear'`

### components/calculator/Calculator.tsx

`'use client'`; `useReducer(pressKey, initialState)`; display is a `role="status"`/`aria-live="polite"`
`<output>` with Tailwind tokens (`bg-card`, `border-border`); keypad is a 4-column grid mapping `KEYPAD`
to `<Button aria-label={label} onClick={() => dispatch(key)}>`, `cn()` for operator/equals variants.

### app/calculator/page.tsx

Default export page rendering `<Calculator />` centered on the page.

## Files to change

| File | Change |
| --- | --- |
| `package.json` (+ `package-lock.json`) | add `vitest` devDependency and `"test": "vitest run"` |
| `vitest.config.ts` | new: node environment, `@` alias to repo root, include `lib/**/*.test.ts` |
| `types/calculator.ts` | new: calculator types |
| `lib/calculator.ts` | new: `initialState`, `calculate`, `formatNumber`, `pressKey`, `KEYPAD` |
| `lib/calculator.test.ts` | new: Vitest tests for AC-1..AC-5 |
| `components/calculator/Calculator.tsx` | new: UI component |
| `app/calculator/page.tsx` | new: route `/calculator` |

## Risks

- **New dependency (Vitest)**: needed because the repo has no test runner and FR-006/SC-001 require unit tests;
  approved by the user. Dev-only, not shipped to the client bundle. Pin a version compatible with the repo's Node.
- `tsconfig.json` includes `**/*.ts`, so `lib/calculator.test.ts` and `vitest.config.ts` are type-checked by
  `tsc --noEmit` and `next build`; imports come from `vitest`, which ships its own types.
- Floating-point rounding to 12 significant digits may differ from a physical calculator for very large numbers
  (acceptable for this slice).
