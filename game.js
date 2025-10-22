let humanScore = 0;
let getComputerChoice = 0;

function getComputerChoice() {
  choices = ["rock", "paper", "scissors"];
  let randomIndex = Math.floor(Math.random() * choices.length);
  let randomComputerChoice = choices[randomIndex];
  return randomComputerChoice;
}

function getHumanChoice() {
  choice = prompt("Enter your choice (rock, paper, scissors): ");
  return choice;
}

getHumanChoice();
