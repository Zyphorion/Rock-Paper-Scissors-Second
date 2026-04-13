console.log("Hello World")

function getComputerChoice() {
    const choice = Math.random();
    if (choice < 0.33) {
        return "rock";
    } else if (choice < 0.66) {
        return "paper";
    } else {
        return "scissors";
    }
}


// 1. Select all buttons inside the 'allbuttons' div
const buttons = document.querySelectorAll('#allbuttons button');

let humanScore = 0;
let computerScore = 0;
let roundsPlayed = 0;

buttons.forEach(button => {
    button.addEventListener('click', () => {
        if (roundsPlayed >= 5) return; // Prevent further rounds

        const humanChoice = button.id;
        const computerChoice = getComputerChoice();

        console.log("Human Choice recorded:", humanChoice);
        console.log("Computer Choice recorded:", computerChoice);
        playRound(humanChoice, computerChoice);
        console.log(`Current Score - Human: ${humanScore}, Computer: ${computerScore}`);

        roundsPlayed++;
        if (roundsPlayed >= 5) {
            buttons.forEach(btn => btn.disabled = true);
            console.log("--- Game Over ---");
            if (humanScore > computerScore) {
                console.log("Congratulations! You won the game!");
            } else if (computerScore > humanScore) {
                console.log("The computer won the game. Better luck next time!");
            } else {
                console.log("The game ended in a draw!");
            }
            console.log(`Final Score - Human: ${humanScore}, Computer: ${computerScore}`);
        }
    });
});

function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        console.log(`It's a tie! Both chose ${humanChoice}.`);
    } else if (
        (humanChoice === "rock" && computerChoice === "scissors") ||
        (humanChoice === "paper" && computerChoice === "rock") ||
        (humanChoice === "scissors" && computerChoice === "paper")
    ) {
        humanScore++;
        console.log(`You win! ${humanChoice} beats ${computerChoice}.`);
    } else {
        computerScore++;
        console.log(`You lose! ${computerChoice} beats ${humanChoice}.`);
    }
}
