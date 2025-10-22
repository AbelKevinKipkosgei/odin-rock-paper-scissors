// Function to get a random computer choice
function getComputerChoice() {
  const choices = ["rock", "paper", "scissors"];
  let randomIndex = Math.floor(Math.random() * choices.length);
  let randomComputerChoice = choices[randomIndex];
  return randomComputerChoice;
}

// Function to get a user input using the prompt
function getHumanChoice() {
  const choice = prompt("Enter your choice (rock, paper, scissors): ");
  return choice;
}

// Function to implement one round of the game
function playRound(humanChoice, computerChoice) {
  humanChoice = humanChoice.toLowerCase();
  computerChoice = computerChoice.toLowerCase();

  if (humanChoice === computerChoice) {
    console.log(`It's a tie! You both chose ${capitalize(humanChoice)}`);
    return "tie";
  }

  if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    console.log(
      `You win! ${capitalize(humanChoice)} beats ${capitalize(computerChoice)}`
    );
    return "human";
  } else {
    console.log(
      `You lose! ${capitalize(computerChoice)} beats ${capitalize(humanChoice)}`
    );
    return "computer";
  }
}

// Helper function to capitalize first letter
function capitalize(choiceWord) {
  let titleCaseChoice =
    choiceWord.charAt(0).toUpperCase() + choiceWord.slice(1).toLowerCase();
  return titleCaseChoice;
}

// Function to simulate 5 rounds of the game
function playGame() {
  let humanScore = 0;
  let computerScore = 0;
  let round;

  for (round = 1; round <= 5; round++) {
    const humanSelection = getHumanChoice();
    const computerSelection = getComputerChoice();
    const winner = playRound(humanSelection, computerSelection);

    if (winner === "human") {
      humanScore++;
      console.log(`Round: ${round}, Winner: You`);
    } else if (winner === "computer") {
      computerScore++;
      console.log(`Round: ${round}, Winner: Computer`);
    } else if (winner === "tie") {
      console.log(`Round: ${round}, Winner: Tie`);
    }
  }

  // Final results
  if (humanScore > computerScore) {
    console.log("You won the game!");
  } else if (computerScore > humanScore) {
    console.log("Computer won the game!");
  } else {
    console.log("It's a tie!");
  }
}

// Start game
playGame();
