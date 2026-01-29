let board = document.getElementById("board");
let statusText = document.getElementById("status");

let cells = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;

function showBoard() {
  board.innerHTML = "";  // Clear the board
  for (let i = 0; i < 9; i++) {
    let cell = document.createElement("div");  // Create a square
    cell.className = "cell";                   // Give it a class for styling
    cell.innerText = cells[i];                 // Show X or O
    cell.onclick = function () {
      playerMove(i);                           // Handle click
    };
    board.appendChild(cell);                   // Add it to the board
  }
}

function playerMove(index) {
  if (cells[index] === "" && gameActive) {
    cells[index] = currentPlayer;   // Put X or O
    showBoard();                    // Update display
    if (checkWinner()) {
      statusText.innerText = "Player " + currentPlayer + " wins!";
      gameActive = false;
    } else if (isDraw()) {
      statusText.innerText = "It's a draw!";
      gameActive = false;
    } else {
      currentPlayer = currentPlayer === "X" ? "O" : "X";
      statusText.innerText = "Player " + currentPlayer + "'s turn";
    }
  }
}

function checkWinner() {
  let winPositions = [
    [0,1,2], [3,4,5], [6,7,8], // rows
    [0,3,6], [1,4,7], [2,5,8], // columns
    [0,4,8], [2,4,6]           // diagonals
  ];
  for (let i = 0; i < winPositions.length; i++) {
    let [a, b, c] = winPositions[i];
    if (cells[a] === currentPlayer && cells[b] === currentPlayer && cells[c] === currentPlayer) {
      return true;
    }
  }
  return false;
}

function isDraw() {
  return cells.every(cell => cell !== "");
}

function resetGame() {
  cells = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  gameActive = true;
  statusText.innerText = "Player " + currentPlayer + "'s turn";
  showBoard();
}

showBoard();
