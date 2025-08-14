const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const resetButton = document.getElementById('reset');

let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = 'X';
let running = true;

const winningConditions = [
    [0,1,2],[3,4,5],[6,7,8],  // rows
    [0,3,6],[1,4,7],[2,5,8],  // columns
    [0,4,8],[2,4,6]           // diagonals
];

function updateStatus(message) {
    statusText.textContent = message;
}

function checkWinner() {
    let winner = null;
    for (let condition of winningConditions) {
        const [a, b, c] = condition;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            winner = board[a];
            break;
        }
    }

    if (winner) {
        updateStatus(`🎉 Player ${winner} wins!`);
        running = false;
    } else if (!board.includes('')) {
        updateStatus(`🤝 It's a draw!`);
        running = false;
    } else {
        updateStatus(`Current Turn: ${currentPlayer}`);
    }
}

function cellClick() {
    const index = this.getAttribute('data-index');
    if (board[index] !== '' || !running) return;

    board[index] = currentPlayer;
    this.textContent = currentPlayer;
    checkWinner();
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
}

function resetGame() {
    board = ['', '', '', '', '', '', '', '', ''];
    cells.forEach(cell => cell.textContent = '');
    currentPlayer = 'X';
    running = true;
    updateStatus(`Current Turn: ${currentPlayer}`);
}

// Event listeners
cells.forEach(cell => cell.addEventListener('click', cellClick));
resetButton.addEventListener('click', resetGame);

// Initialize
updateStatus(`Current Turn: ${currentPlayer}`);
