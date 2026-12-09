# Feature Specification: Welcome to Nexus Chat start screen

Run: br-a78130d1 · Branch: buildroom/br-a78130d1-welcome-to-nexus-chat-now-start

**Feature Directory**: `specs/br-a78130d1`
**Created**: 2026-12-09
**Status**: Draft
**Input**: "nexus chat Now start" plus scope answers below.

## Clarifications

### Session 2026-12-09

- Q: What should "welcome to Nexus Chat, Now start" deliver? → A: Replace the "Select a conversation" EmptyState with a "Welcome to Nexus Chat" screen and a "Start chatting" button.
- Q: Where does it live in the app? → A: `components/chat/EmptyState.tsx`, rendered by `ChatWindow` when no conversation is selected.
- Q: Who is it for and what happens on Start? → A: Any chat user; "Start chatting" opens the first conversation from `lib/mockData.ts`.
- Q: How should we verify it works? → A: Add Vitest + React Testing Library (dev dependencies, approved by user) and write component tests for the welcome screen.
- Q: Which slice should this build cover? → A: Welcome screen + Start button only, max 3 acceptance criteria (assumed; not answered).

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Start chatting from the welcome screen (Priority: P1)

A chat user opens Nexus Chat with no conversation selected. Instead of a "Select a conversation" placeholder, they see a "Welcome to Nexus Chat" screen with a "Start chatting" button. Clicking it opens the first conversation in the inbox.

**Why this priority**: It is the whole slice: a clear entry point into the chat app.

**Independent Test**: Component tests render `EmptyState` / `InboxLayout` with synthetic or mock data and assert the heading, the button, and that clicking the button shows the first conversation.

**Acceptance Scenarios**:

1. **AC-1**: Given no conversation is selected, when the chat window renders, then the empty state shows the heading "Welcome to Nexus Chat" and no longer shows "Select a conversation".
2. **AC-2**: Given the welcome screen is shown, when it renders, then it contains an accessible button named "Start chatting".
3. **AC-3**: Given the inbox has conversations from `lib/mockData.ts` and none is selected, when the user clicks "Start chatting", then the first conversation (`conversations[0]`) becomes active and its header and messages are shown instead of the welcome screen.

### Edge Cases

- Conversation list is empty: the "Start chatting" button is not actionable (disabled or hidden) and nothing breaks.
- Once a conversation is active, the welcome screen is not shown.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: `EmptyState` MUST show the heading "Welcome to Nexus Chat" and a short supporting line.
- **FR-002**: `EmptyState` MUST render a "Start chatting" button that calls an `onStart` callback passed down from `ChatWindow`.
- **FR-003**: `InboxLayout` MUST handle `onStart` by setting the active conversation to the first conversation in its list.
- **FR-004**: If there are no conversations, the button MUST NOT trigger a selection (disabled or not rendered).
- **FR-005**: The repo MUST gain a `test` script running Vitest with React Testing Library and a DOM environment, with component tests covering AC-1 to AC-3.

### Key Entities

- **Conversation** (`types/chat.ts`): existing type; only `id` and the order of `lib/mockData.ts` `conversations` are used.

## Success Criteria *(mandatory)*

- **SC-001**: `npm test` passes with tests for AC-1, AC-2 and AC-3.
- **SC-002**: `npm run lint`, `npm run typecheck` and `npm run build` still pass.

## Assumptions

- Audience: any chat user; no auth or roles involved.
- Slice: welcome screen + Start button only, at most 3 acceptance criteria (assumed, Q5 unanswered).
- New dev dependencies: `vitest`, `@testing-library/react` (approved by user); `jsdom` (and `@vitejs/plugin-react` / `@testing-library/jest-dom` only if required) added as dev dependencies for the DOM test environment (assumed).
- Existing styling (Tailwind theme tokens, lucide-react icon) and `'use client'` component conventions are kept.
- Tests use the existing synthetic mock data or inline synthetic data only.

### Out of scope

- Mobile visibility of the empty state (currently hidden below `md` via `md:flex`).
- A separate landing route, onboarding flow, name entry or tips.
- Creating new conversations.
