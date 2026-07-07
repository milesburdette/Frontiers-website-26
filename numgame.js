const numField = document.getElementById('num-field');
const messageText = document.getElementById('message-text');
const guessCountText = document.getElementById('guess-count-text');
const guessButton = document.getElementById('guess-button');
const resetButton = document.getElementById('reset-button')

//set min and max values
let min=1;
let max=100;
//secret number to be guessed
let secret;
//count of guesses made
let guessCount = 0;


function loadGame() {
    secret = Math.floor(Math.random() * (max-min+1)) + min;
    guessCount = 0;
    messageText.textContent = "Enter a number and make your first guess."
    guessCountText.textContent = "Guess Count: 0";

    console.log("Secret Number is: " + secret) //for debugging
}


loadGame();