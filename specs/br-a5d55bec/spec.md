# Feature Specification: Simple calculator

Run: br-a5d55bec · Branch: buildroom/br-a5d55bec-simple-calculator

**Feature Directory**: `specs/br-a5d55bec`
**Created**: 2026-12-09
**Status**: Draft
**Input**: "Build the Simple calculator" plus scope answers below.

## Clarifications

### Session 2026-12-09

- Q: Where should the calculator live in the NexChat app? → A: New page at `app/calculator/page.tsx` with a `components/calculator/Calculator.tsx` component.
- Q: How does the user operate the calculator? → A: Click on-screen keypad buttons; result shown in a display.
- Q: Who uses it and how does it relate to chat? → A: Any chat user, standalone tool (no chat integration).
- Q: Which slice should this build deliver? → A: Basic + - x / with digits, decimal point, clear (C) and equals; divide-by-zero shows "Error".
- Q: How do we verify it works? → A: Add Vitest (new dependency, approved by user) and unit-test a pure `lib/calculator.ts` evaluate function.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Do a basic calculation (Priority: P1)

A NexChat user opens `/calculator`, clicks digits and an operator on the on-screen keypad, presses `=`, and sees the result in the display.

**Why this priority**: This is the whole value of the feature.

**Independent Test**: Unit tests on the pure calculation logic in `lib/calculator.ts` (Vitest), plus the page building and rendering at `/calculator`.

**Acceptance Scenarios**:

1. **AC-1**: Given the display shows `0`, when the user enters `1`, `2`, `.`, `5`, then the display shows `12.5`; and when a second `.` is entered in the same number, it is ignored (display stays `12.5`).
2. **AC-2**: Given two operands, when the user applies `+`, `-`, `x` or `/` and presses `=`, then the display shows the correct result (e.g. `7 + 5 = 12`, `7 - 5 = 2`, `7 x 5 = 35`, `7 / 2 = 3.5`, `0.1 + 0.2 = 0.3`).
3. **AC-3**: Given any number divided by zero, when the user presses `=`, then the display shows `Error`; and the next digit press starts a fresh calculation.
4. **AC-4**: Given any state (mid-entry, after a result or after `Error`), when the user presses `C`, then the display resets to `0` and no pending operator or operand remains.
5. **AC-5**: Given the app is running, when a user navigates to `/calculator`, then a page renders the `Calculator` component with a display and a keypad built from a keypad definition exported by `lib/calculator.ts` that contains digits `0-9`, `.`, `+`, `-`, `x`, `/`, `=` and `C`, each with a non-empty accessible label (unit-tested on the definition; page verified by build).

### Edge Cases

- Leading zeros: entering `0`, `0`, `7` shows `7`.
- Pressing `=` with no pending operator leaves the display unchanged.
- Pressing an operator twice in a row replaces the pending operator.
- Pressing a digit right after a result starts a new number.
- Chained operators evaluate left to right (`2 + 3 x 4 =` gives `20`).

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST provide a page at `app/calculator/page.tsx` rendering `components/calculator/Calculator.tsx`.
- **FR-002**: The calculator MUST be operated by clicking on-screen keypad buttons and show the current entry or result in a display.
- **FR-003**: System MUST support digits, a single decimal point per number, `+`, `-`, `x`, `/`, `=` and `C`.
- **FR-004**: Division by zero MUST show `Error` instead of `Infinity` or `NaN`.
- **FR-005**: Calculation logic MUST be a pure, UI-free module in `lib/calculator.ts` so it can be unit-tested.
- **FR-006**: The repo MUST gain Vitest as a dev dependency and an npm `test` script that runs the `lib/calculator.ts` unit tests.
- **FR-007**: Results MUST be rounded to remove floating-point noise (e.g. `0.1 + 0.2` shows `0.3`).

### Key Entities

- **CalculatorState**: current display value, stored operand, pending operator (`+`, `-`, `x`, `/` or none), and whether the next digit starts a new number. Client-side only; no persistence, no personal data.

## Success Criteria *(mandatory)*

- **SC-001**: All Vitest unit tests for AC-1 to AC-4 pass via `npm test`.
- **SC-002**: `npm run build`, `npm run lint` and `npm run typecheck` pass with the new page and component.
- **SC-003**: `/calculator` renders the display and all keypad buttons listed in AC-5.

## Assumptions

- Audience: any NexChat user; standalone tool with no chat integration (no link from chat UI, no sending results to chat).
- Operators chain left to right like a basic pocket calculator (no operator precedence).
- After `Error`, a digit press or `C` starts fresh.
- Keyboard input, `%`, `+/-`, backspace and scientific functions are out of scope for this slice.
- Vitest is the only new dependency (approved by the user); component rendering tests are out of scope; UI is verified by build, lint, typecheck.
- Styling follows existing conventions (Tailwind theme tokens, `components/ui/button` primitives, `cn()` from `lib/utils.ts`).
