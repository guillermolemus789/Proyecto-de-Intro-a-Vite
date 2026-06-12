let secretNumber;
let attempts;

export function initGame() {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    return attempts;
}

export function checkGuess(guess) {
    attempts++;
    
    if (guess === secretNumber) {
        return { status: 'win', message: '¡Felicidades! ¡Adivinaste el número!', attempts };
    } else if (guess < secretNumber) {
        return { status: 'low', message: 'Demasiado bajo. Intenta con un número mayor.', attempts };
    } else {
        return { status: 'high', message: 'Demasiado alto. Intenta con un número menor.', attempts };
    }
}