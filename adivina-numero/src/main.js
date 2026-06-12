import { initGame, checkGuess } from './game.js';

const guessInput = document.getElementById('guessInput');
const guessButton = document.getElementById('guessButton');
const messageEl = document.getElementById('message');
const attemptsEl = document.getElementById('attempts');
const restartButton = document.getElementById('restartButton');

function startNewGame() {
    const initialAttempts = initGame();
    attemptsEl.textContent = `Intentos: ${initialAttempts}`;
    messageEl.textContent = '';
    messageEl.style.color = 'inherit';
    
    guessInput.value = '';
    guessInput.disabled = false;
    guessButton.disabled = false;
    restartButton.style.display = 'none';
    
    guessInput.focus();
}

function handleGuess() {
    const guess = parseInt(guessInput.value, 10);
    
    if (isNaN(guess) || guess < 1 || guess > 100) {
        messageEl.textContent = 'Por favor, ingresa un número válido entre 1 y 100.';
        messageEl.style.color = '#ff4646';
        return;
    }

    const result = checkGuess(guess);
    attemptsEl.textContent = `Intentos: ${result.attempts}`;
    messageEl.textContent = result.message;

    if (result.status === 'win') {
        messageEl.style.color = '#42b883';
        guessInput.disabled = true;
        guessButton.disabled = true;
        restartButton.style.display = 'inline-block';
    } else {
        messageEl.style.color = '#eebb4d';
    }
    
    guessInput.value = '';
    guessInput.focus();
}

guessButton.addEventListener('click', handleGuess);

guessInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleGuess();
    }
});

restartButton.addEventListener('click', startNewGame);

startNewGame();