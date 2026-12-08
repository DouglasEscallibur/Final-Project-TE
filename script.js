// The game board has 6 rows and 7 columns.
var rows = 6;
var columns = 7;
var board = [];
var currentPlayer = "blue";
var playerOne = "";
var playerTwo = "";
var gameStarted = false;
var gameOver = false;

// Get the parts of the page that the game needs.
var gameBoard = document.getElementById("board");
var statusText = document.getElementById("status");
var playerForm = document.getElementById("player-form");

// Start the game after the players enter their names.
playerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    playerOne = document.getElementById("player-one").value.trim();
    playerTwo = document.getElementById("player-two").value.trim();

    if (playerOne === "" || playerTwo === "") {
        alert("Please enter a name for both players.");
        return;
    }

    document.getElementById("blue-name").textContent = playerOne;
    document.getElementById("red-name").textContent = playerTwo;

    gameStarted = true;
    startNewGame();
});

// Make an empty board and show it on the page.
function startNewGame() {
    board = [];

    for (var row = 0; row < rows; row++) {
        board[row] = [];

        for (var col = 0; col < columns; col++) {
            board[row][col] = "";
        }
    }

    currentPlayer = "blue";
    gameOver = false;
    statusText.textContent = playerOne + "'s turn";
    showBoard();
    updateTurn();
}

// Create the clickable spaces on the board.
function showBoard() {
    gameBoard.innerHTML = "";

    for (var row = 0; row < rows; row++) {
        for (var col = 0; col < columns; col++) {
            var space = document.createElement("button");
            space.className = "cell";

            if (board[row][col] !== "") {
                space.classList.add(board[row][col]);
            }

            space.setAttribute("type", "button");
            space.setAttribute("aria-label", "Column " + (col + 1));
            space.disabled = !gameStarted || gameOver;

            space.addEventListener("click", function() {
                var chosenColumn = Number(this.getAttribute("data-column"));
                dropPiece(chosenColumn);
            });

            space.setAttribute("data-column", col);
            gameBoard.appendChild(space);
        }
    }
}

// Drop a piece into the lowest open space in a column.
function dropPiece(col) {
    if (!gameStarted || gameOver) {
        return;
    }

    for (var row = rows - 1; row >= 0; row--) {
        if (board[row][col] === "") {
            board[row][col] = currentPlayer;
            showBoard();

            if (checkWinner(row, col)) {
                var winnerName = currentPlayer === "blue" ? playerOne : playerTwo;
                statusText.textContent = winnerName + " wins!";
                gameOver = true;
                saveResult(currentPlayer);
                showBoard();
                return;
            }

            if (boardIsFull()) {
                statusText.textContent = "It's a draw!";
                gameOver = true;
                saveResult("draw");
                showBoard();
                return;
            }

            if (currentPlayer === "blue") {
                currentPlayer = "red";
            } else {
                currentPlayer = "blue";
            }

            var nextName = currentPlayer === "blue" ? playerOne : playerTwo;
            statusText.textContent = nextName + "'s turn";
            updateTurn();
            return;
        }
    }
}

// Check the four possible directions from the last piece.
function checkWinner(row, col) {
    var directions = [
        [0, 1],   // horizontal
        [1, 0],   // vertical
        [1, 1],   // diagonal
        [1, -1]   // other diagonal
    ];

    for (var i = 0; i < directions.length; i++) {
        var rowChange = directions[i][0];
        var colChange = directions[i][1];
        var count = 1;

        count += countPieces(row, col, rowChange, colChange);
        count += countPieces(row, col, -rowChange, -colChange);

        if (count >= 4) {
            return true;
        }
    }

    return false;
}

// Count matching pieces in one direction.
function countPieces(row, col, rowChange, colChange) {
    var count = 0;
    var nextRow = row + rowChange;
    var nextCol = col + colChange;

    while (
        nextRow >= 0 && nextRow < rows &&
        nextCol >= 0 && nextCol < columns &&
        board[nextRow][nextCol] === currentPlayer
    ) {
        count++;
        nextRow += rowChange;
        nextCol += colChange;
    }

    return count;
}

// Check whether there are any empty spaces left.
function boardIsFull() {
    for (var col = 0; col < columns; col++) {
        if (board[0][col] === "") {
            return false;
        }
    }

    return true;
}

// Highlight the player whose turn it is.
function updateTurn() {
    document.getElementById("blue-card").classList.remove("current");
    document.getElementById("red-card").classList.remove("current");

    if (currentPlayer === "blue") {
        document.getElementById("blue-card").classList.add("current");
    } else {
        document.getElementById("red-card").classList.add("current");
    }
}

// Save the result in the browser.
function saveResult(result) {
    var stats = JSON.parse(localStorage.getItem("connectFourStats"));

    if (stats === null) {
        stats = {
            blueWins: 0,
            redWins: 0,
            draws: 0,
            playerOne: "",
            playerTwo: ""
        };
    }

    if (result === "blue") {
        stats.blueWins++;
    } else if (result === "red") {
        stats.redWins++;
    } else {
        stats.draws++;
    }

    stats.playerOne = playerOne;
    stats.playerTwo = playerTwo;

    localStorage.setItem("connectFourStats", JSON.stringify(stats));
}

// Start another game with the same players.
document.getElementById("new-game").addEventListener("click", function() {
    if (playerOne !== "" && playerTwo !== "") {
        gameStarted = true;
        startNewGame();
    } else {
        statusText.textContent = "Enter player names to begin";
    }
});

// Draw an empty board when the page first opens.
startNewGame();
gameStarted = false;
statusText.textContent = "Enter player names to begin";
showBoard();
