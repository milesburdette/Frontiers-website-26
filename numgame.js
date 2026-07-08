const numField = document.getElementById('num-field');
const messageText = document.getElementById('message-text');
const guessCountText = document.getElementById('guess-count-text');
const guessButton = document.getElementById('guess-button');
const resetButton = document.getElementById('reset-button')
const minField = document.getElementById('minimum-field');
const maxField = document.getElementById('maximum-field');
const minError = document.getElementById('min-error');
const maxError = document.getElementById('max-error');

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


function updateRange() {
    const minInputValue = parseInt(minField.value);
    const maxInputValue = parseInt(maxField.value);
    let isValid = true;

    // Validate Minimum box
    if (isNaN(minInputValue)) {
        minError.style.display = 'inline';
        isValid = false;
    } else {
        minError.style.display = 'none';
    }

    // Validate Maximum box
    if (isNaN(maxInputValue)) {
        maxError.style.display = 'inline';
        isValid = false;
    } else {
        maxError.style.display = 'none';
    }

    // Extra validation: Make sure min isn't higher or equal to max
    if (isValid && minInputValue >= maxInputValue) {
        maxError.textContent = "⚠️ Max must be greater than Min";
        maxError.style.display = 'inline';
        isValid = false;
    } else {
        maxError.textContent = "⚠️ Enter a number"; // Reset warning text back to default
    }

    // If both boxes have valid numbers, update our game boundaries and restart
    if (isValid) {
        min = minInputValue;
        max = maxInputValue;
        
        // This naturally triggers your existing function to pick a new number 
        // with the new min and max values, resetting the guess counter!
        loadGame(); 
        
        // Update the screen text to reflect the brand new range
        messageText.textContent = `Range updated! Guess a number between ${min} and ${max}.`;
    }
}

function loadGame() {
    secret = Math.floor(Math.random() * (max-min+1)) + min;
    guessCount = 0;
    messageText.textContent = "Enter a number and make your first guess."
    guessCountText.textContent = "Guess Count: 0";
    numField.value = '';
    numField.textContent = '';
    console.log("Secret Number is: " + secret) //for debugging
}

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



// Set the initial visual numbers in the boxes on page load
minField.value = min;
maxField.value = max;

// Start the game for the first time
loadGame();