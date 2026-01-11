const choiceButtons = document.querySelectorAll(".btn-choice");
const playerDisplay = document.querySelector("#player-view");
const playerImage = document.createElement("img");
const cpuDisplay = document.querySelector("#cpu-view");
const cpuImage = document.createElement("img");
const roundDisplay = document.querySelector("#round-count");
const resetButton = document.querySelector("#reset-btn");
const player_score = document.querySelector("#player-score");
const cpu_score = document.querySelector("#cpu-score");
const arena = document.querySelector(".arena");
const round_result = document.querySelector("#round-result");
const game_over = document.querySelector("#game-over");
const controls = document.querySelector(".controls");

let MAX_ROUNDS = 5;
let playerMove;
let cpuMove;
let playerScore = 0;
let cpuScore = 0;
let currentRound = 0;
let isplayerwin;
let message;

let choiceMap = {
    rock: "https://img.icons8.com/ios-filled/50/ffffff/rock.png",
    paper: "https://img.icons8.com/ios-filled/50/ffffff/paper.png",
    scissor: "https://img.icons8.com/ios-filled/50/ffffff/scissors.png"
};

function render_UI() {
    playerScore = playerScore > 0 ? playerScore : 0;
    cpuScore = cpuScore > 0 ? cpuScore : 0;
    currentRound = currentRound > 0 ? currentRound : 0;


    player_score.textContent = playerScore > 0 ? playerScore : "0";
    cpu_score.textContent = cpuScore > 0 ? cpuScore : "0";

    resetButton.style.display = MAX_ROUNDS === currentRound ? "initial" : "none";
    arena.style.display = MAX_ROUNDS === currentRound ? "none" : "flex";
    controls.style.display = MAX_ROUNDS === currentRound ? "none" : "flex";


    round_result.textContent = currentRound === MAX_ROUNDS ? final_score() : message;
    game_over.style.display = currentRound === MAX_ROUNDS ? "initial" : "none";
    track_round();
}

function cpu_choice(choice) {
    // ["stone", "Paper", "scissor"]
    const choices = Object.keys(choiceMap);

    const randomIndex = Math.floor(Math.random() * choices.length);

    const randomChoice = choices[randomIndex];
    cpuDisplay.textContent = "";
    cpuMove = randomChoice;
    cpuImage.setAttribute("src", choice[randomChoice]);
    cpuDisplay.appendChild(cpuImage);
}

function check_winner() {
    let isplayerwin = false;
    if (playerMove === cpuMove) {
        message = "TIE!";
    } else if (playerMove === "rock" && cpuMove === "scissor") {
        playerScore++;
        isplayerwin = true;
        message = "User Win!";
    } else if (playerMove === "paper" && cpuMove === "rock") {
        playerScore++;
        isplayerwin = true;
        message = "User Win!";
    } else if (playerMove === "scissor" && cpuMove === "paper") {
        playerScore++;
        isplayerwin = true;
        message = "User Win!";
    } else if (playerMove === "rock" && cpuMove === "paper") {
        cpuScore++;
        message = "Cpu Win!";
    } else if (playerMove === "paper" && cpuMove === "scissor") {
        cpuScore++;
        message = "Cpu Win!";
    } else if (playerMove === "scissor" && cpuMove === "rock") {
        cpuScore++;
        message = "Cpu Win!";
    }
    return isplayerwin;
}

function track_round() {
    currentRound++;
    roundDisplay.textContent = MAX_ROUNDS >= currentRound ? `Round: ${currentRound} / 5` : `Round: 0 / 5`;
}

function final_score() {
    if (currentRound === MAX_ROUNDS) {
        if (playerScore === cpuScore) {
            message = "TIE!";
        } else if (playerScore > cpuScore) {
            message = "Player Is Win!";
        }
        else {
            message = "Computer Is Win!";
        }
    }
    return message;
}


choiceButtons.forEach(function (e) {
    e.addEventListener("click", function () {
        // set player image
        playerDisplay.textContent = "";
        playerMove = e.dataset.choice;
        playerImage.setAttribute("src", e.children[0].src);
        playerDisplay.appendChild(playerImage);

        // set cpu image
        cpu_choice(choiceMap);

        // check the winning 
        check_winner();
        render_UI();
    });
});

function reset() {
    message = undefined;
    playerScore = 0;
    cpuScore = 0;
    currentRound = 0;

    playerDisplay.textContent = "?";
    cpuDisplay.textContent = "?";

    player_score.textContent = "0";
    cpu_score.textContent = "0";

    resetButton.style.display = "none";
    arena.style.display = "flex";
    controls.style.display = "flex";


    round_result.textContent = "Choose your move";
    game_over.style.display = "none";
}

resetButton.addEventListener("click", function () {
    reset();
});