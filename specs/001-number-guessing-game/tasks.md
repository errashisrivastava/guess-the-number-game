# Tasks: Number Guessing Game

**Input**: Design documents from `/specs/001-number-guessing-game/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/ui-contract.md, quickstart.md

**Tests**: Manual scenario verification as outlined in quickstart.md (no automated tests requested).

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Path Conventions

- Static files located in `src/` at repository root:
  - `src/index.html`
  - `src/style.css`
  - `src/app.js`

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Create source directory `src/` at project root
- [X] T002 [P] Create the basic HTML layout skeleton at `src/index.html`
- [X] T003 [P] Initialize the style sheet at `src/style.css` with color variables

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core styles and script setup that all user stories depend on

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T004 Implement basic page reset styles and layout wrapper in `src/style.css`
- [X] T005 Initialize JavaScript file `src/app.js` with `gameState` object structure and event listeners

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Start Game & Make Guesses (Priority: P1) 🎯 MVP

**Goal**: Load the game, generate a secret number (1-100), submit guesses, and get too high/too low hints.

**Independent Test**: Open `src/index.html` in browser, inspect console to see secret number, enter different numbers, and verify high/low feedback updates and guess count increments.

### Implementation for User Story 1

- [X] T006 [P] [US1] Create guess form (input and submit button) and feedback container in `src/index.html`
- [X] T007 [US1] Implement random secret number generation (1-100) on page load in `src/app.js`
- [X] T008 [US1] Bind click and keyboard enter events to submit guess in `src/app.js`
- [X] T009 [US1] Implement guess comparison logic and count updates in `src/app.js`

**Checkpoint**: At this point, the game should be fully playable (high/low hints work, guess counter counts up).

---

## Phase 4: User Story 2 - Win & Celebration (Priority: P2)

**Goal**: Transition to victory screen with bouncy celebration animations when the correct number is guessed, displaying total guess count and a "Play Again" button to restart.

**Independent Test**: Play the game, input the correct number, see the victory screen with the correct total tries, and click "Play Again" to start a new game with a fresh secret number.

### Implementation for User Story 2

- [X] T010 [P] [US2] Add victory screen structure and play again buttons to `src/index.html`
- [X] T011 [P] [US2] Implement CSS animations and styles for celebration view in `src/style.css`
- [X] T012 [US2] Handle win condition and transition views in `src/app.js`
- [X] T013 [US2] Implement restart game handler in `src/app.js`

**Checkpoint**: At this point, the core game loop is complete, including winning and restarting.

---

## Phase 5: User Story 3 - Input Validation & Friendly Help (Priority: P3)

**Goal**: Support players by validating guesses, warning about invalid/out-of-bound inputs, and ignoring them in guess counts.

**Independent Test**: Enter non-numeric values or numbers outside 1-100, verify warning messages are shown in a helpful tone, and guess counter does not increment.

### Implementation for User Story 3

- [X] T014 [US3] Implement input validation checks for guess boundaries and non-numbers in `src/app.js`
- [X] T015 [US3] Add validation warning style definitions to `src/style.css`

**Checkpoint**: All user stories are fully functional and robust.

---

## Phase N: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [X] T016 Run scenario validation described in `specs/001-number-guessing-game/quickstart.md`
- [X] T017 [P] Polish styling with modern rounded corners, playful fonts, and responsive design in `src/style.css`
- [X] T018 Add developer log to print secret number to console in `src/app.js` for easy manual verification

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion
- **User Stories (Phase 3+)**: All depend on Foundational phase completion
  - User Story 1 (P1) must be implemented first as it is the core MVP
  - User Story 2 (P2) depends on User Story 1 working
  - User Story 3 (P3) can be built in parallel or after User Story 2

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- UI/HTML and CSS design tasks marked [P] can be written concurrently with Javascript logic

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Play the basic game and verify state works

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test MVP!
3. Add User Story 2 → Test win state and restart
4. Add User Story 3 → Test edge cases and validation
5. Run final Polish phase
