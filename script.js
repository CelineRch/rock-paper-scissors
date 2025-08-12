const ROCK = 0
const PAPER = 1
const SCISSORS = 2

let humanScore = 0
let computerScore = 0

const buttons = document.querySelectorAll("button")
buttons.forEach(button => button.addEventListener("click", () => {
    playRound(getHumanChoice(button.classList[0]), getComputerChoice())
}))

const result = document.createElement("div")
const round = document.createElement("p")
const score = document.createElement("p")
const final = document.createElement("p")
document.body.appendChild(result)
result.appendChild(round)
result.appendChild(score)
result.appendChild(final)


function getComputerChoice() {
    return Math.round(Math.random() * 2)
}

function getHumanChoice(value) {
    switch (value) {
        case "rock":
            return ROCK
        case "paper":
            return PAPER
        case "scissors":
            return SCISSORS
    }
}

function choiceToString(choice) {
    switch (choice) {
        case ROCK: return "Rock"
        case PAPER: return "Paper"
        case SCISSORS: return "Scissors"
    }
}

function playRound(humanChoice, computerChoice) {
    const winText = "You win the round! " + choiceToString(humanChoice) + " beats " + choiceToString(computerChoice)
    const loseText = "You lose the round! " + choiceToString(computerChoice) + " beats " + choiceToString(humanChoice)

    let winner 

    if (humanChoice === computerChoice) {
        round.textContent = "It's a tie! You both chose " + choiceToString(humanChoice)
        winner = 0
    } else if (humanChoice === ROCK) {
        if (computerChoice === PAPER) {
            round.textContent = loseText
            winner = -1
        } else {
            round.textContent = winText
            winner = 1
        }
    } else if (humanChoice === SCISSORS) {
        if (computerChoice === ROCK) {
            round.textContent = loseText
            winner = -1
        } else {
            round.textContent = winText
            winner = 1
        }
    } else if (humanChoice === PAPER) {
        if (computerChoice === SCISSORS) {
            round.textContent = loseText
            winner = -1
        } else {
            round.textContent = winText
            winner = 1
        }
    }

    updateScore(winner)
}

function updateScore(winner) { 
    if (winner == 1)
        humanScore++
    else if (winner == -1)
        computerScore++

    score.textContent = "Score: " + humanScore + "-" + computerScore

    if (humanScore == 5 || computerScore == 5) {
        displayWinner()
    }
    else {
        final.textContent = '';
    }
}

function displayWinner() {

    if (humanScore > computerScore) {
        final.textContent = "You win!"
    } else {
        final.textContent = "You lost :("
    }

    humanScore = 0;
    computerScore = 0;
}