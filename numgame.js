const numField = document.getElementById('num-field');
const messageText = document.getElementById('message-text');
const guessCountText = document.getElementById('guess-count-text');
const guessButton = document.getElementById('guess-button');
const resetButton = document.getElementById('reset-button')
const maxField = document.getElementById('maximum-field');
const minField = document.getElementById('minimum-field');

//set min and max values
let min=1;
let max=100;
//secret number to be guessed
let secret;
//count of guesses made
let guessCount = 0;

let myConfetti = null
if (window.confetti) {
    myConfetti = confetti.create(null, {
        resize: true,
        useWorker: true
    });
}

function loadGame() {
    secret = Math.floor(Math.random() * (max-min+1)) + min;
    guessCount = 0;
    messageText.textContent = "Enter a number and make your first guess."
    guessCountText.textContent = "Guess Count: 0";
    numField.value = '';
    numField.textContent = '';
    minField.value = document.getElementById('minimum-field');
    maxField.value = document.getElementById('maximum-field');
    console.log("Secret Number is: " + secret) //for debugging
}   console.log("min: " + minField) //for debugging
    console.log("max: " + maxField) //for debugging

function makeGuess() {
    const guess = parseInt(numField.value);
    if (isNaN(guess)) {
        messageText.textContent = "Please enter a valid number.";
        return;
    }

    guessCount++;
    guessCountText.textContent = "Guess Count: " + guessCount;

    if (guess === secret) {
        messageText.textContent = "Congratulation! You've guessed the number!";
        if (myConfetti) {
            myConfetti({
                particleCount: 2000,
                spread: 200
               
            });
        }
    } else if (guess < secret) {
        messageText.textContent = "Too low! Try again!";
    } else {
        messageText.textContent = "Too High! Try again!";
    }
}

numField.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        makeGuess();
    }
});

minField.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        makeGuess();
    }
});

maxField.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        makeGuess();
    }
});


loadGame();