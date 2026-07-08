const words = [
    "apple",
    "horse",
    "three",
    "mango",
    "gator",
    "beans",
]

let secretWord = "";
let tries = 0;

const guessField = document.getElementById("guess-field")
const messageText = document.getElementById("message-text")
const historyTableBody = document.getElementById("history-table-body")
const secretDisplay = document.getElementById("secret-display")

function startGame() {
    secretWord = words[Math.floor(Math.random() * words.length)];
    tries = 0;
    guessField.value = "";
    messageText.textContent = "Enter a 5-letter word.";
    historyTableBody.innerHTML = "";
    hideSecretWord();

    console.log("Secret word: ", secretWord); //for debugging
}

function hideSecretWord() {
    secretDisplay.textContent = "";
    for (let i = 0; i < secretWord.length; i++) {
        let box = document.createElement("span");
        box.innerHTML = "?";
        secretDisplay.appendChild(box);
    }
}

function showSecretWord() {
    secretDisplay.textContent = "";
    for (let i = 0; i < secretWord.length; i++) {
        let box = document.createElement("span");
        box.innerHTML = secretWord[i];
        secretDisplay.appendChild(box);
    }
}

function checkGuess() {
    const guess = guessField.value.toLowerCase();
    tries++;
    if (guess.length !== secretWord.length) {
        messageTest.textContent = "Please enter a 5 letter word.";
        return;
    }
    //check the guess against the secret word
    resultHTML = buildLetterFeedback(guess);
    if (guess === secretWord) {
        messageText.textContent = "Congrats! You've guessed the word!";
        showSecretWord()
        addGuessToTable(guess, resultHTML)
    } else {messageText.textContent = "Not Yet. Try another word!"
        addGuessToTable(guess, resultHTML);
    }
    guessField.value = "";
}

function buildLetterFeedback(guess) {
    let resultHTML = "";
    for (let i = 0; i<guess.length; i++) {
        let letter = guess[i];
        let cssClass = "";

        if (guess[i] === secretWord[i]) {
            cssClass = "correct";
        } else if (secretWord.includes(letter)) {
            cssClass = "close";
        } else {
            cssClass = "wrong";
        }
        resultHTML += `<span class="letter-box ${cssClass}">${letter.toUpperCase()}</span>`;
    }
    return resultHTML;
}

function addGuessToTable(guess, resultHTML) {
    const row = document.createElement("tr");
    let tryCell = document.createElement("td");
    tryCell.textContent = tries;
    let guessCell = document.createElement("td");
    guessCell.innerHTML = guess.toUpperCase();
    let resultCell = document.createElement("td");
    resultCell.innerHTML = resultHTML;
    row.appendChild(tryCell);
    row.appendChild(guessCell);
    row.appendChild(resultCell);
    historyTableBody.appendChild(row);

}

startGame()