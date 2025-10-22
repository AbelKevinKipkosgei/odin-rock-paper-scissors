let humanScore = 0;
let computerScore = 0;

// Function to get a random computer choice
function getComputerChoice() {
  choices = ["rock", "paper", "scissors"];
  let randomIndex = Math.floor(Math.random() * choices.length);
  let randomComputerChoice = choices[randomIndex];
  return randomComputerChoice;
}

// Function to get a user input using the prompt
function getHumanChoice() {
  choice = prompt("Enter your choice (rock, paper, scissors): ");
  return choice;
}

// Function to implement one round of the game
function playRound(humanChoice, computerChoice) {
  humanChoice = humanChoice.toLowerCase();
  computerChoice = computerChoice.toLowerCase();

  if (humanChoice === computerChoice) {
    return `It's a tie! You both chose ${humanChoice}.`;
  }

  if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    humanScore++;
    return `You win! ${humanChoice
      .charAt(0)
      .toUpperCase()} beats ${computerChoice.charAt(0).toUpperCase()}.`;
  } else {
    computerScore++;
    return `You lose! ${computerChoice
      .charAt(0)
      .toUpperCase()} beats ${humanChoice.charAt(0).toUpperCase()}.`;
  }
}

// Function calls and assignment
const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();
playRound(humanSelection, computerSelection);
