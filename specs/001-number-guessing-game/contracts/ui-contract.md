# UI Contract: Number Guessing Game

Since this is a client-only single-page web application, the primary contract is the interface exposed via the DOM structure.

## DOM Element Bindings

The application logic will bind to and interact with the following DOM element IDs:

| Element ID | HTML Tag | Description / Role |
| :--- | :--- | :--- |
| `guess-input` | `<input>` | Numeric input field where the player enters their guess. |
| `submit-btn` | `<button>` | Button clicked to submit the entered guess. |
| `restart-btn` | `<button>` | Button clicked to reset the game and start a new session. |
| `feedback-msg` | `<p>` | Cheerful display element for high/low hints, validation errors, or victory text. |
| `guess-count` | `<span>` | Numerical counter showing total valid guesses in the current session. |
| `game-screen` | `<div>` | Container showing the active guessing form. |
| `celebration-screen`| `<div>` | Container showing the win celebration and "Play Again" controls (hidden by default). |

## Event Handlers

The script will register and listen to the following events:

1. **Submit Guess**:
   - Element: `submit-btn` (click) and `guess-input` (keydown: Enter).
   - Action: Reads value from `guess-input`, runs validation, updates state, and renders feedback.
2. **Start / Restart Game**:
   - Element: `restart-btn` (click).
   - Action: Re-initializes state (generates new `secretNumber`, resets `guessCount`, sets `isPlaying` to true), clears inputs, and resets view states.
