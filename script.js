"use strict";

let humanScore = 0;
let computerScore = 0;

const container = document.querySelector('#container');

const buttons = document.createElement('div');
container.append(buttons);

const rock = document.createElement('button');
rock.id = 'rock';
rock.textContent = "Rock"
buttons.append(rock);
rock.addEventListener('click', () => {
    const humanChoice = 'rock';
    const computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
    determineWinner();
})

const paper = document.createElement('button');
paper.id = 'paper';
buttons.append(paper);
paper.textContent = "Paper"
paper.addEventListener('click', () => {
    const humanChoice = 'paper';
    const computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
    determineWinner();
})

const scissors = document.createElement('button');
scissors.id = 'scissors';
buttons.append(scissors);
scissors.textContent = "Scissors"
scissors.addEventListener('click', () => {
    const humanChoice = 'scissors';
    const computerChoice = getComputerChoice();
    playRound(humanChoice, computerChoice);
    determineWinner();
})

const result = document.createElement('p');
result.id = 'result';
container.append(result);

const humanScoreDisplay = document.createElement('p')
const computerScoreDisplay = document.createElement('p');
container.append(humanScoreDisplay, computerScoreDisplay);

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

function playRound(humanChoice, computerChoice) {
    if (humanChoice === 'rock' && computerChoice === 'scissors') {
        result.textContent = 'You win! Rock beats Scissors.';
        humanScore++;
        humanScoreDisplay.textContent = `Your score: ${humanScore}`;
        computerScoreDisplay.textContent = `Computer's score: ${computerScore}`;
    } else if (humanChoice === 'paper' && computerChoice === 'rock') {
        result.textContent = 'You win! Paper beats Rock.';
        humanScore++;
        humanScoreDisplay.textContent = `Your score: ${humanScore}`;
        computerScoreDisplay.textContent = `Computer's score: ${computerScore}`;
    } else if (humanChoice === 'scissors' && computerChoice === 'paper') {
        result.textContent = 'You win! Scissors beats Paper.';
        humanScore++;
        humanScoreDisplay.textContent = `Your score: ${humanScore}`;
        computerScoreDisplay.textContent = `Computer's score: ${computerScore}`;
    } else if (humanChoice === computerChoice) {
        result.textContent = `It's a tie! Both players picked ${humanChoice.at(0).toUpperCase() + humanChoice.slice(1)}.`;
        humanScoreDisplay.textContent = `Your score: ${humanScore}`;
        computerScoreDisplay.textContent = `Computer's score: ${computerScore}`;
    } else {
        result.textContent = `You lose! ${computerChoice.at(0).toUpperCase() + computerChoice.slice(1)} beats ${humanChoice.at(0).toUpperCase() + humanChoice.slice(1)}.`;
        computerScore++;
        humanScoreDisplay.textContent = `Your score: ${humanScore}`;
        computerScoreDisplay.textContent = `Computer's score: ${computerScore}`;
    }
}

function determineWinner() {
    if (humanScore === 5) {
        result.textContent = 'You won the game!';
        humanScore = 0;
        computerScore = 0;
    } else if (computerScore === 5) {
        result.textContent = 'You lost the game';
        humanScore = 0;
        computerScore = 0;
    }
}