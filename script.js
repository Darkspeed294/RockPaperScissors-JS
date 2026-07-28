let humanChoice = null;
let computerChoice = getComputerChoice();
let result = playRound(getComputerChoice, getComputerChoice);
let humanScore = 0;
let computerScore = 0;


function getHumanChoice(){
    let decision = prompt("Make your choice: rock, paper or scissors");
    return decision.toLowerCase();
}

function getRandomInt() {
    return Math.floor(Math.random() * 3);
}

function getComputerChoice() {
    let randomNumber = getRandomInt();
    if(randomNumber == 0) {
        return 'rock'
    }
    else if(randomNumber == 1) {
        return 'paper'
    }
    else if(randomNumber == 2) {
        return 'scissors'
    }
}

function playRound(human, computer) {
    console.log(`You chose: ${human}`);
    console.log(`Computer chose: ${computer}`);

    if (human === computer) {
        return "It's a tie!"
    } else if (
        (human === 'rock' && computer === 'scissors') ||
        (human === 'paper' && computer === 'rock') ||
        (human === 'scissors' && computer === 'paper')
    ) {
        humanScore++;
            if (humanScore >= 5){
        let replay = prompt("you have won!\nplay again? y/n");
        if (replay === "y"){
            humanScore = null;
            computerScore = 0;
        }
        else {
            prompt("game over!");
        }
    }
        return console.log("You win!");
    } else {
        computerScore++;
                    if (computerScore >= 5){
        let replay = prompt("you have lost!\nplay again? y/n");
        if (replay === "y"){
            humanScore = null;
            computerScore = 0;
        }
        else {
            prompt("game over!");
        }
        return console.log("Computer wins!");
    }
}}

function playAgain(human, computer, humanScore, computerScore) {
    const decision = prompt(`The computer chose: ${computer}\nand you chose: ${human}\n${humanScore} - ${computerScore}\nwhat is your next move?`);
    return decision.toLowerCase();
}

// Wait for DOM content to be ready
document.addEventListener('DOMContentLoaded', () => {
    console.log("hello world!"); // Safe!
    if(humanChoice === null){
        humanChoice = getHumanChoice(); // Start by getting first choice.
    }

    while (humanChoice !== null) {
        const computerChoice = getComputerChoice();
        const result = playRound(humanChoice, computerChoice, humanScore, computerScore);
        
        // Loop continues if user says "yes"
        humanChoice = playAgain(humanChoice, computerChoice, humanScore, computerScore);
    }

    console.log("Game Over!");
});