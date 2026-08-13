const cells = document.querySelectorAll(".cell");

const turnText = document.getElementById("turn");

const gameScreen = document.getElementById("gameScreen");

const resultScreen = document.getElementById("resultScreen");

const resultTitle = document.getElementById("resultTitle");

const resultMessage = document.getElementById("resultMessage");

const resultIcon = document.getElementById("resultIcon");

const newGameButton = document.getElementById("newGame");

const resetScoreButton = document.getElementById("resetScore");

const resultResetScoreButton =
    document.getElementById("resultResetScore");

const xScoreElement = document.getElementById("xScore");

const oScoreElement = document.getElementById("oScore");

const drawScoreElement =
    document.getElementById("drawScore");


/* =========================
   GAME VARIABLES
========================= */

let currentPlayer = "X";

let gameActive = true;

let board = [
    "", "", "",
    "", "", "",
    "", "", ""
];


/* =========================
   SCORE
========================= */

let scores = {
    X: 0,
    O: 0,
    draw: 0
};


/* =========================
   WINNING PATTERNS
========================= */

const winningPatterns = [

    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6]

];


/* =========================
   CELL CLICK
========================= */

cells.forEach((cell) => {

    cell.addEventListener("click", () => {

        const index = Number(cell.dataset.index);


        // Don't allow invalid move
        if (board[index] !== "" || !gameActive) {
            return;
        }


        // Store move
        board[index] = currentPlayer;


        // Show symbol
        cell.textContent = currentPlayer;


        // Add player class
        cell.classList.add(
            currentPlayer.toLowerCase()
        );


        /* Check Winner */

        const winningPattern = checkWinner();

        if (winningPattern) {

            gameActive = false;


            // Highlight winning cells
            winningPattern.forEach((index) => {

                cells[index].classList.add("winner");

            });


            // Increase score
            scores[currentPlayer]++;


            updateScore();


            // Show result after short delay
            setTimeout(() => {

                showResult(
                    `Player ${currentPlayer} Wins!`,
                    `Congratulations! Player ${currentPlayer} won the game.`,
                    "🏆"
                );

            }, 600);


            return;
        }


        /* Check Draw */

        if (board.every(cell => cell !== "")) {

            gameActive = false;

            scores.draw++;

            updateScore();


            setTimeout(() => {

                showResult(
                    "It's a Draw!",
                    "Nobody won this time. Try again!",
                    "🤝"
                );

            }, 400);


            return;
        }


        /* Change Player */

        currentPlayer =
            currentPlayer === "X" ? "O" : "X";


        turnText.textContent =
            `Player ${currentPlayer}'s Turn`;

    });

});


/* =========================
   CHECK WINNER
========================= */

function checkWinner() {

    for (let pattern of winningPatterns) {

        const [a, b, c] = pattern;


        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {

            return pattern;

        }

    }

    return null;
}


/* =========================
   SHOW RESULT
========================= */

function showResult(title, message, icon) {

    resultTitle.textContent = title;

    resultMessage.textContent = message;

    resultIcon.textContent = icon;


    gameScreen.style.display = "none";

    resultScreen.style.display = "flex";
}


/* =========================
   UPDATE SCORE
========================= */

function updateScore() {

    xScoreElement.textContent = scores.X;

    oScoreElement.textContent = scores.O;

    drawScoreElement.textContent = scores.draw;
}


/* =========================
   NEW GAME
========================= */

newGameButton.addEventListener("click", startNewGame);


/* =========================
   RESET SCORE BUTTONS
========================= */

resetScoreButton.addEventListener(
    "click",
    resetScore
);


resultResetScoreButton.addEventListener(
    "click",
    resetScore
);


/* =========================
   START NEW GAME
========================= */

function startNewGame() {

    board = [
        "", "", "",
        "", "", "",
        "", "", ""
    ];


    currentPlayer = "X";

    gameActive = true;


    // Clear cells
    cells.forEach((cell) => {

        cell.textContent = "";

        cell.classList.remove(
            "x",
            "o",
            "winner"
        );

    });


    turnText.textContent =
        "Player X's Turn";


    // Show game screen
    resultScreen.style.display = "none";

    gameScreen.style.display = "flex";
}


/* =========================
   RESET SCORE
========================= */

function resetScore() {

    scores.X = 0;

    scores.O = 0;

    scores.draw = 0;


    updateScore();


    // Also start fresh game
    startNewGame();
}