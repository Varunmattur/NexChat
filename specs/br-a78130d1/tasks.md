# Tasks: Welcome to Nexus Chat start screen

**Input**: [spec.md](spec.md), [plan.md](plan.md) · **Run**: br-a78130d1
Each task writes its test first, then the code. Build Room limits: ≤8 tasks, ~10 files.

## Phase 1: Setup

- [X] T001 [AC-1, AC-2, AC-3] Test setup: add `test` script (`vitest run`) and dev deps `vitest`, `@testing-library/react`, `jsdom` to package.json (+ package-lock.json); add vitest.config.ts (jsdom, `@` alias, esbuild jsx automatic)

## Phase 2: User Story 1 - Start chatting from the welcome screen (P1)

- [ ] T002 [AC-1, AC-2] Test + code: welcome heading "Welcome to Nexus Chat" and accessible "Start chatting" button (disabled without `onStart`) in components/chat/EmptyState.tsx, tests in components/chat/EmptyState.test.tsx
- [ ] T003 [AC-1, AC-3] Test + code: pass `onStart` through components/chat/ChatWindow.tsx and select `conversations[0]` in components/chat/InboxLayout.tsx; test in components/chat/InboxLayout.test.tsx (welcome shown initially, click opens first conversation header + messages)

## Phase 3: Polish

- [ ] T004 [AC-1, AC-2, AC-3] Verify `npm test`, `npm run lint`, `npm run typecheck`, `npm run build` pass

## Dependencies

T001 → T002 → T003 → T004
