const board = document.getElementById("board");
const statusTxt = document.getElementById("status");
const resetBtn = document.getElementById("resetBtn");
const pvpBtn = document.getElementById("pvpBtn");
const cpuBtn = document.getElementById("cpuBtn");

let cells = [];
let currentPlayer = "X";
let gameActive = false;
let boardState = ["", "", "", "", "", "", "", "", ""];
let vsCPU = false;

// Create game board boxes
function createBoard() {
    board.innerHTML = "";
    cells = [];

    for (let i = 0; i < 9; i++) {
        const box = document.createElement("div");
        box.classList.add("box");
        box.dataset.index = i;
        board.appendChild(box);
        cells.push(box);

        box.addEventListener("click", () => handleMove(i));
    }
}

createBoard();

// =========================
// GAME MODES
// =========================
pvpBtn.onclick = () => {
    vsCPU = false;
    startGame();
};

cpuBtn.onclick = () => {
    vsCPU = true;
    startGame();
};

function startGame() {
    boardState = ["", "", "", "", "", "", "", "", ""];
    gameActive = true;
    currentPlayer = "X";
    statusTxt.textContent = vsCPU ? "You are X — Your Turn" : "Player X Turn";
    cells.forEach(c => c.textContent = "");
}

// =========================
// GAME LOGIC
// =========================
function handleMove(index) {
    if (!gameActive || boardState[index] !== "") return;

    // Player move
    boardState[index] = currentPlayer;
    cells[index].textContent = currentPlayer;

    if (checkWin(currentPlayer)) {
        statusTxt.textContent = `${currentPlayer} Wins!`;
        gameActive = false;
        return;
    }

    if (boardState.every(cell => cell !== "")) {
        statusTxt.textContent = "It's a Draw!";
        gameActive = false;
        return;
    }

    // Switch turn
    currentPlayer = currentPlayer === "X" ? "Y" : "X";
    statusTxt.textContent = `Player ${currentPlayer} Turn`;

    // Computer move
    if (vsCPU && currentPlayer === "Y") {
        setTimeout(cpuMove, 500);
    }
}

// Simple Computer AI
function cpuMove() {
    if (!gameActive) return;

    let empty = boardState
        .map((v, i) => (v === "" ? i : null))
        .filter(v => v !== null);

    let randomCell = empty[Math.floor(Math.random() * empty.length)];
    handleMove(randomCell);
}

// =========================
// WIN CHECK
// =========================
const wins = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6]            // diagonals
];

function checkWin(player) {
    return wins.some(pattern =>
        pattern.every(i => boardState[i] === player)
    );
}

// =========================
// RESET BUTTON
// =========================
resetBtn.onclick = startGame;
