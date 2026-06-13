"use strict";

function getComputerChoice() {
    let random = Math.floor(Math.random() * 3);
    if (random === 0) {
        return 'rock';
    } else if (random === 1) {
        return 'paper';
    } else {
        return 'scissors';
    }
}

function getHumanChoice() {
    return prompt('Choose Rock, Paper, or Scissors', '').toLowerCase();
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    let result;
    function playRound(humanChoice, computerChoice) {
        if (humanChoice === 'rock' && computerChoice === 'scissors') {
            console.log('You win! Rock beats Scissors.');
            humanScore++;
        } else if (humanChoice === 'paper' && computerChoice === 'rock') {
            console.log('You win! Paper beats Rock.')
            humanScore++;
        } else if (humanChoice === 'scissors' && computerChoice === 'paper') {
            console.log('You win! Scissors beats Paper.')
            humanScore++;
        } else if (humanChoice === computerChoice) {
            console.log(`It's a tie! Both players picked ${humanChoice}.`);
        } else {
            console.log(`You lose! ${computerChoice} beats ${humanChoice}.`)
            computerScore++;
        }
    }
    for (let i = 0; i < 5; i++) {
        // declare choice variables each loop to get new value from getChoice functions each round
        const humanChoice = getHumanChoice();
        const computerChoice = getComputerChoice();
        playRound(humanChoice, computerChoice);
    }
    if (humanScore > computerScore) {
        result = `You won the game with a final score of ${humanScore} to ${computerScore} out of 5 rounds.`;
    } else if (computerScore > humanScore) {
        result = `You lost the game with a final score of ${humanScore} to ${computerScore} out of 5 rounds.`;
    } else {
        result = 'The game ended in a tie with a final score of ${humanScore} to ${computerScore} out of 5 rounds.'
    }
    console.log(result);
}

playGame();