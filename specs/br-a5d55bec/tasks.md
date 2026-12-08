# Tasks: Simple calculator

**Run**: br-a5d55bec · **Input**: [spec.md](spec.md), [plan.md](plan.md)
Each task is written test first (Vitest in `lib/calculator.test.ts`), then the code to make it pass.

## Phase 1: Setup

- [X] T001 [AC-1] [AC-2] [AC-3] [AC-4] [AC-5] Setup: add `vitest` devDependency and `"test": "vitest run"` script in `package.json`; add `vitest.config.ts` (node env, `@` alias)

## Phase 2: Core logic (User Story 1, P1)

- [X] T002 [AC-1] Test + code: calculator types in `types/calculator.ts`; `initialState` and digit/decimal entry in `pressKey` (`lib/calculator.ts`), incl. leading zeros and second `.` ignored
- [X] T003 [AC-2] Test + code: operators `+ - x /`, `=`, left-to-right chaining, operator replacement and float rounding (`0.1 + 0.2 = 0.3`) in `lib/calculator.ts`
- [X] T004 [AC-3] Test + code: divide by zero shows `Error`; next digit starts a fresh calculation in `lib/calculator.ts`
- [ ] T005 [AC-4] Test + code: `C` resets to `0` with no pending operator/operand from mid-entry, after result and after `Error` in `lib/calculator.ts`
- [ ] T006 [AC-5] Test + code: `KEYPAD` definition in `lib/calculator.ts` containing 0-9, `.`, `+`, `-`, `x`, `/`, `=`, `C`, each with a non-empty label

## Phase 3: UI

- [ ] T007 [AC-5] Code: `components/calculator/Calculator.tsx` (`'use client'`, `useReducer(pressKey)`, display + keypad from `KEYPAD` with `aria-label`s)
- [ ] T008 [AC-5] Code + verify: `app/calculator/page.tsx` renders `<Calculator />`; run `npm test`, `npm run lint`, `npm run typecheck`, `npm run build`

## Coverage

| AC | Tasks | Test |
| --- | --- | --- |
| AC-1 | T001, T002 | `lib/calculator.test.ts` › digit and decimal entry |
| AC-2 | T001, T003 | `lib/calculator.test.ts` › operators and equals |
| AC-3 | T001, T004 | `lib/calculator.test.ts` › divide by zero |
| AC-4 | T001, T005 | `lib/calculator.test.ts` › clear |
| AC-5 | T001, T006, T007, T008 | `lib/calculator.test.ts` › keypad definition; page verified by build |
