# Quickstart & Validation Guide: Number Guessing Game

This guide describes how to run the game locally and validate that all scenarios defined in the [spec.md](./spec.md) work correctly.

## Prerequisites

- Any modern web browser (Google Chrome, Firefox, Safari, Microsoft Edge).
- No web server or build step is required. The game runs directly from local HTML.

## Running the Application

1. Open a terminal or file explorer and locate the `src/` directory.
2. Open `src/index.html` in your web browser. E.g., double-click the file, or run:
   ```bash
   open src/index.html
   ```

## Validation Scenarios

### Scenario 1: Initial Game State

1. Open `src/index.html`.
2. **Verify**:
   - The game title is visible.
   - An input field for the guess is focused or visible.
   - The guess counter displays `0`.
   - The feedback message welcomes the player in a friendly, supportive tone.

### Scenario 2: Making a Guess (Too Low / Too High)

1. Open `src/index.html`.
2. Enter `50` in the input field and click "Submit" (or press Enter).
3. Check the feedback:
   - If the message says "too high", type `25` and submit.
   - If the message says "too low", type `75` and submit.
4. **Verify**:
   - The feedback text updates instantly with a fun, supportive tone.
   - The guess counter increases to `1` (then `2`).

### Scenario 3: Win Celebration & Reset

1. For test purposes, open the browser's developer console (F12 or right-click -> Inspect -> Console).
2. Look at the console logs: the game logs the secret number upon starting (e.g. `[Secret Dev Mode Helper] Shh, the secret number is: X`). This helper is added for simple validation.
3. Enter the logged secret number `X` into the input field and click "Submit".
4. **Verify**:
   - The guessing form is hidden, and the celebration view appears.
   - Bouncy, cheerful congratulations text is displayed.
   - The total number of attempts is shown correctly.
   - Clicking "Play Again" resets the board, changes the secret number (verify in console), and sets guess count back to `0`.

### Scenario 4: Friendly Validation Checks

1. Enter `150` and click "Submit".
2. **Verify**: A warm warning reminds you that the range is 1-100, and the guess count remains `0`.
3. Enter `hello` and click "Submit".
4. **Verify**: A warm warning asks you to type a valid number, and the guess count remains `0`.
