function getComputerChoice() {
  choices = ["rock", "paper", "scissors"];
  let randomIndex = Math.floor(Math.random() * choices.length);
  let randomComputerChoice = choices[randomIndex];
  return randomComputerChoice;
}
