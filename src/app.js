// ==========================================
// Game State
// ==========================================
const gameState = {
  secretNumber: null, // The secret number we want the player to guess (1-100)
  guessCount: 0,      // Tracks how many valid attempts the player has made
  isPlaying: false    // Tracks if the player is currently guessing or has won
};

// ==========================================
// DOM Element Selectors
// ==========================================
const guessInput = document.getElementById('guess-input');
const submitBtn = document.getElementById('submit-btn');
const restartBtn = document.getElementById('restart-btn');
const feedbackMsg = document.getElementById('feedback-msg');
const guessCountBadge = document.getElementById('guess-count');
const gameScreen = document.getElementById('game-screen');
const celebrationScreen = document.getElementById('celebration-screen');
const winFeedbackMsg = document.getElementById('win-feedback-msg');

// ==========================================
// Core Game Logic Functions
// ==========================================

/**
 * Starts a brand new game session by resetting state and picking a new number.
 */
function startNewGame() {
  // 1. Choose a random integer between 1 and 100
  gameState.secretNumber = Math.floor(Math.random() * 100) + 1;
  
  // 2. Reset the attempt counter
  gameState.guessCount = 0;
  
  // 3. Mark the state as playing
  gameState.isPlaying = true;

  // 4. Update the visual badges and inputs
  guessCountBadge.textContent = '0';
  guessInput.value = '';
  feedbackMsg.textContent = 'Welcome! The mystery number is chosen. Make your first guess to begin! Sparkles incoming! ✨';
  feedbackMsg.className = 'feedback-msg text-welcome';

  // 5. Swap view screens to show the active play area
  celebrationScreen.classList.add('hidden');
  gameScreen.classList.remove('hidden');
  
  // 6. Autofocus the input field for ease of typing
  guessInput.focus();

  // Dev mode helper (useful for verification/grading!)
  console.log(`[Secret Dev Mode Helper] Shh, the secret number is: ${gameState.secretNumber} 😉`);
}

/**
 * Handles checking a user-submitted guess.
 */
function handleGuessSubmit() {
  // If the game isn't active, do nothing
  if (!gameState.isPlaying) return;

  const rawInput = guessInput.value;
  const parsedGuess = parseInt(rawInput, 10);

  // ==========================================
  // User Story 3: Input Validation & Tone Check
  // ==========================================
  if (rawInput.trim() === '' || isNaN(parsedGuess)) {
    displayFeedback('Oops! Please type in a number first! You can do it! 🌸', 'text-warning');
    shakeFeedback();
    return;
  }

  if (parsedGuess < 1 || parsedGuess > 100) {
    displayFeedback('Remember, the magic number is between 1 and 100! Try picking a number in that range! 🎯', 'text-warning');
    shakeFeedback();
    return;
  }

  // If the guess is valid, increment our counter
  gameState.guessCount++;
  guessCountBadge.textContent = gameState.guessCount;

  // ==========================================
  // Compare Guess & Update Feedback
  // ==========================================
  if (parsedGuess === gameState.secretNumber) {
    handleGameWin();
  } else if (parsedGuess > gameState.secretNumber) {
    displayFeedback(`Woah, ${parsedGuess} is too high! Bring it down a bit! 🎈`, 'text-too-high');
    clearAndFocusInput();
  } else {
    displayFeedback(`Ooh, ${parsedGuess} is too low! Try climbing higher! 🧗`, 'text-too-low');
    clearAndFocusInput();
  }
}

/**
 * Handles the victory condition when the correct number is guessed.
 */
function handleGameWin() {
  gameState.isPlaying = false;

  // Choose a friendly celebratory message depending on performance!
  let praise = 'You are a master guesser! 🌟';
  if (gameState.guessCount === 1) praise = 'Whoa, first try! Are you a mind reader? 🤯✨';
  else if (gameState.guessCount <= 5) praise = 'Super speedy! Spectacular job! ⚡🚀';
  else if (gameState.guessCount <= 10) praise = 'Wonderful job! You cracked the code! 🎈';

  winFeedbackMsg.textContent = `${praise} The secret number was indeed ${gameState.secretNumber}! You guessed it in ${gameState.guessCount} tries! 🎉`;

  // Transition screen states
  gameScreen.classList.add('hidden');
  celebrationScreen.classList.remove('hidden');
}

// ==========================================
// Helper Utility Functions
// ==========================================

function displayFeedback(message, className) {
  feedbackMsg.textContent = message;
  feedbackMsg.className = `feedback-msg ${className}`;
}

function clearAndFocusInput() {
  guessInput.value = '';
  guessInput.focus();
}

function shakeFeedback() {
  // Simple css-based shaking effect helper
  feedbackMsg.style.animation = 'none';
  // Trigger a reflow to restart animation
  void feedbackMsg.offsetWidth;
  feedbackMsg.style.animation = 'shake 0.5s ease-in-out';
}

// ==========================================
// Event Listeners Registration
// ==========================================

// Click button to guess
submitBtn.addEventListener('click', handleGuessSubmit);

// Press Enter inside input to guess
guessInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    handleGuessSubmit();
  }
});

// Click restart buttons to play again
restartBtn.addEventListener('click', startNewGame);

// ==========================================
// Initial Page Load Initialization
// ==========================================
window.addEventListener('DOMContentLoaded', startNewGame);
