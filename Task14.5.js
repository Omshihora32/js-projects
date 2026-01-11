// refine code of Task14.js

const choiceButtons = document.querySelectorAll(".btn-choice");
const playerDisplay = document.querySelector("#player-view");
const cpuDisplay = document.querySelector("#cpu-view");
const roundDisplay = document.querySelector("#round-count");
const resetButton = document.querySelector("#reset-btn");
const playerScoreEl = document.querySelector("#player-score");
const cpuScoreEl = document.querySelector("#cpu-score");
const arena = document.querySelector(".arena");
const roundResult = document.querySelector("#round-result");
const gameOverText = document.querySelector("#game-over");
const controls = document.querySelector(".controls");

const playerImage = document.createElement("img");
const cpuImage = document.createElement("img");

const MAX_ROUNDS = 5;

let playerScore = 0;
let cpuScore = 0;
let currentRound = 0;
let isGameOver = false;

const choiceMap = {
    rock: "https://img.icons8.com/ios-filled/50/ffffff/rock.png",
    paper: "https://img.icons8.com/ios-filled/50/ffffff/paper.png",
    scissor: "https://img.icons8.com/ios-filled/50/ffffff/scissors.png"
};

function getRandomCpuChoice() {
    const choices = Object.keys(choiceMap);
    return choices[Math.floor(Math.random() * choices.length)];
}

function updateChoiceDisplay(display, imgElement, src) {
    imgElement.src = src;
    display.textContent = "";
    display.appendChild(imgElement);
}

function checkWinner(player, cpu) {
    if (player === cpu) {
        roundResult.textContent = "It's a tie!";
        return;
    }

    const playerWins =
        (player === "rock" && cpu === "scissor") ||
        (player === "paper" && cpu === "rock") ||
        (player === "scissor" && cpu === "paper");

    if (playerWins) {
        playerScore++;
        playerScoreEl.textContent = playerScore;
        roundResult.textContent = "You win this round!";
    } else {
        cpuScore++;
        cpuScoreEl.textContent = cpuScore;
        roundResult.textContent = "CPU wins this round!";
    }
}

function endGame() {
    isGameOver = true;
    resetButton.style.display = "block";
    arena.style.display = "none";
    controls.style.display = "none";

    if (playerScore === cpuScore) {
        gameOverText.textContent = "Game Over — It's a Tie!";
    } else if (playerScore > cpuScore) {
        gameOverText.textContent = "Game Over — You Win!";
    } else {
        gameOverText.textContent = "Game Over — CPU Wins!";
    }
}

choiceButtons.forEach(button => {
    button.addEventListener("click", () => {
        if (isGameOver) return;

        const playerMove = button.dataset.choice;
        const cpuMove = getRandomCpuChoice();

        updateChoiceDisplay(playerDisplay, playerImage, choiceMap[playerMove]);
        updateChoiceDisplay(cpuDisplay, cpuImage, choiceMap[cpuMove]);

        checkWinner(playerMove, cpuMove);

        currentRound++;
        roundDisplay.textContent = `Round: ${currentRound} / ${MAX_ROUNDS}`;

        if (currentRound === MAX_ROUNDS) {
            endGame();
        }
    });
});

function resetGame() {
    playerScore = 0;
    cpuScore = 0;
    currentRound = 0;
    isGameOver = false;

    playerScoreEl.textContent = "0";
    cpuScoreEl.textContent = "0";
    playerDisplay.textContent = "?";
    cpuDisplay.textContent = "?";
    roundResult.textContent = "Choose your move";
    gameOverText.textContent = "";

    arena.style.display = "flex";
    controls.style.display = "flex";
    resetButton.style.display = "none";

    roundDisplay.textContent = `Round: 0 / ${MAX_ROUNDS}`;
}

resetButton.addEventListener("click", resetGame);