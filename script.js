const cells = document.querySelectorAll(".cell");
const statusText = document.querySelector("#status");
const restartBtn = document.querySelector("#restart");

const winLines = [
  [0,1,2], [3,4,5], [6,7,8], 
  [0,3,6], [1,4,7], [2,5,8],
  [0,4,8], [2,4,6]           
];

let currentPlayer = "X";
let board = ["", "", "", "", "", "", "", "", ""];
let moves = { X: [], O: [] };
let gameOver = false;
const scores = JSON.parse(localStorage.getItem("scores")) || { X: 0, O: 0, draw: 0 };

function showScores() {
  ["X", "O"].forEach(name => {
    document.querySelector(`#score-${name}`).textContent = scores[name];
  });
}

function addScore(winner) {
  scores[winner]++;
  localStorage.setItem("scores", JSON.stringify(scores));
  showScores();
}

function removeOldest() {
  const oldest = moves[currentPlayer].shift();
  board[oldest] = "";
  cells[oldest].textContent = "";
  cells[oldest].classList.remove("x", "o", "fading");
}

function showFading() {
  cells.forEach(cell => cell.classList.remove("fading"));
  if (!gameOver && moves[currentPlayer].length === 3) {
    cells[moves[currentPlayer][0]].classList.add("fading");
  }
}

const audio = new AudioContext();

function playsound(frequency, duration = 0.12){
    audio.resume();
    const tone = audio.createOscillator();
    const volume = audio.createGain();
    tone.frequency.value = frequency;
    volume.gain.value = 0.1
    tone.connect(volume);
    volume.connect(audio.destination);
    tone.start()
    tone.stop(audio.currentTime + duration);
}

function nameOf(player) {
    return document.querySelector(`#name-${player}`).value.trim() || `Player ${player}`;

}

function updateTurn() {
    statusText.textContent = `${nameOf(currentPlayer)}'s turn`;

}

document.querySelectorAll(".names input").forEach(input => {
    input.addEventListener("input", () => {
        if(!gameOver) updateTurn();
    });
});

function handleClick(event) {
  const cell = event.target;
  const index = Number(cell.dataset.index);

  if (gameOver || board[index] !== "") return;

  board[index] = currentPlayer;
  cell.textContent = currentPlayer;
  cell.classList.add(currentPlayer.toLowerCase());

  moves[currentPlayer].push(index);
  playsound(currentPlayer === "X" ? 520 : 390);
  if (moves[currentPlayer].length > 3) removeOldest();

  const winningLine = winLines.find(line =>
    line.every(i => board[i] === currentPlayer)
  );

    if (winningLine) {
    playsound(880, 0.5);
    statusText.textContent = `${nameOf(currentPlayer)} wins! 🎉`;   
    winningLine.forEach(i => cells[i].classList.add("win"));
    gameOver = true;
    addScore(currentPlayer);
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    updateTurn();                                                   
  }

  showFading();
}

function restartGame() {
  currentPlayer = "X";
  board = ["", "", "", "", "", "", "", "", ""];
  moves = { X: [], O: [] };
  gameOver = false;
  updateTurn();                                                     

  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("x", "o", "win", "fading");
  });
}

showScores();
cells.forEach(cell => cell.addEventListener("click", handleClick));
restartBtn.addEventListener("click", restartGame);

function resetScores() {
    if (!confirm("Reset all scores?")) return;
    scores.X = 0;
    scores.O = 0;
    scores.draw = 0;
    localStorage.removeItem("scores");
    showScores();
    restartGame();
}

document.querySelector("#reset-scores").addEventListener("click", resetScores);