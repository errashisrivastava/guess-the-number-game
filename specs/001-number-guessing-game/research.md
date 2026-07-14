# Research Notes: Number Guessing Game

## Decision: Vanilla HTML, CSS, and JavaScript

- **Chosen Stack**: Pure HTML5, CSS3 (with CSS variables for theme management), and modern ES6 JavaScript.
- **Rationale**: 
  - Aligns with **Principle III: No Complicated Tech** from the project constitution.
  - Can be run directly by double-clicking the `index.html` file in any browser, keeping the setup effortless for beginners.
  - No complex packages, compilation steps, or dependency management required.
- **Alternatives Considered & Rejected**:
  - *React/Vite*: Too much overhead for a simple one-screen game. Vite requires Node.js/npm commands, which adds unnecessary complexity.
  - *Tailwind CSS*: Adds class clutter to HTML which can make reading code harder for beginners, violating **Principle I: Keep It Simple & Readable**. Simple custom CSS with variables is cleaner for this scope.

## Decision: Game State Management & Tone

- **State Representation**: 
  - Keep the game state in a simple JavaScript object (`gameState`) containing: `secretNumber`, `guessCount`, `isPlaying`.
  - No external state libraries. Easy to read and inspect.
- **Tone & UI Celebration**:
  - Follow **Principle II: Fun & Friendly Messages**. Feedback messages will use supportive and bubbly text (e.g., "Ooh, a bit too low! Try climbing higher! 🧗", "Woah, too high! Bring it down a notch! 🎈").
  - Win Celebration: Interactive CSS-based animation (emoji pop, color transitions, bouncing text) to keep things delightful and lively without loading external animation libraries.
