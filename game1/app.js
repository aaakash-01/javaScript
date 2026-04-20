const GridPosition = {
    EMPTY: 'empty',
    YELLOW: 'yellow',
    RED: 'red'
};

class Grid {
    constructor(rows, columns) {
        this.rows = rows;
        this.columns = columns;
        this.initGrid();
    }

    initGrid() {
        this.grid = Array.from({ length: this.rows }, () => Array(this.columns).fill(GridPosition.EMPTY));
    }

    getGrid() {
        return this.grid;
    }

    getColumnCount() {
        return this.columns;
    }

    placePiece(column, piece) {
        if (column < 0 || column >= this.columns) {
            throw new Error("Invalid column");
        }
        if (piece === GridPosition.EMPTY) {
            throw new Error("Invalid piece");
        }
        // Place piece in the lowest empty row
        for (let row = this.rows - 1; row >= 0; row--) {
            if (this.grid[row][column] === GridPosition.EMPTY) {
                this.grid[row][column] = piece;
                return row;
            }
        }
        return -1;  // Column is full
    }

    checkWin(connectN, row, col, piece) {
        // Check horizontal, vertical, diagonal, and anti-diagonal for win
        return this.checkDirection(connectN, row, col, piece, 0, 1) ||  // Horizontal
               this.checkDirection(connectN, row, col, piece, 1, 0) ||  // Vertical
               this.checkDirection(connectN, row, col, piece, 1, 1) ||  // Diagonal
               this.checkDirection(connectN, row, col, piece, 1, -1);   // Anti-diagonal
    }

    checkDirection(connectN, row, col, piece, rowDir, colDir) {
        let count = 0;
        for (let i = -connectN + 1; i < connectN; i++) {
            const r = row + i * rowDir;
            const c = col + i * colDir;
            if (r >= 0 && r < this.rows && c >= 0 && c < this.columns && this.grid[r][c] === piece) {
                count++;
                if (count === connectN) {
                    return true;
                }
            } else {
                count = 0;
            }
        }
        return false;
    }
}

class Player {
    constructor(name, piece) {
        this.name = name;
        this.piece = piece;
    }

    getName() {
        return this.name;
    }

    getPieceColor() {
        return this.piece;
    }
}

class Game {
    constructor(grid, connectN, targetScore) {
        this.grid = grid;
        this.connectN = connectN;
        this.targetScore = targetScore;
        this.players = [
            new Player("Player 1", GridPosition.YELLOW),
            new Player("Player 2", GridPosition.RED)
        ];
        this.score = { "Player 1": 0, "Player 2": 0 };
        this.currentPlayerIndex = 0;

        this.initBoard();
        this.updateStatus();
    }

    initBoard() {
        const gameBoard = document.getElementById('game-board');
        gameBoard.innerHTML = '';
        this.grid.getGrid().forEach((row, rowIndex) => {
            row.forEach((cell, colIndex) => {
                const cellDiv = document.createElement('div');
                cellDiv.className = `cell ${cell}`;
                cellDiv.dataset.row = rowIndex;
                cellDiv.dataset.col = colIndex;
                cellDiv.addEventListener('click', () => this.handleCellClick(colIndex));
                gameBoard.appendChild(cellDiv);
            });
        });
    }

    updateBoard() {
        const gameBoard = document.getElementById('game-board');
        gameBoard.querySelectorAll('.cell').forEach(cell => {
            const row = cell.dataset.row;
            const col = cell.dataset.col;
            cell.className = `cell ${this.grid.getGrid()[row][col]}`;
        });
    }

    handleCellClick(column) {
        const currentPlayer = this.players[this.currentPlayerIndex];
        const row = this.grid.placePiece(column, currentPlayer.getPieceColor());

        if (row === -1) {
            alert('Column is full. Choose another column.');
            return;
        }

        this.updateBoard();

        if (this.grid.checkWin(this.connectN, row, column, currentPlayer.getPieceColor())) {
            this.score[currentPlayer.getName()]++;
            this.updateStatus();
            alert(`${currentPlayer.getName()} wins the round!`);
            this.resetRound();
        } else {
            this.currentPlayerIndex = (this.currentPlayerIndex + 1) % this.players.length;
            this.updateStatus();
        }
    }

    updateStatus() {
        const statusDiv = document.getElementById('game-status');
        const currentPlayer = this.players[this.currentPlayerIndex];
        statusDiv.innerHTML = `${currentPlayer.getName()}'s turn (Piece: ${currentPlayer.getPieceColor()})<br>Score: ${JSON.stringify(this.score)}`;
    }

    resetRound() {
        this.grid.initGrid();
        this.initBoard();
        this.currentPlayerIndex = 0;
        this.updateStatus();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const grid = new Grid(6, 7);
    new Game(grid, 4, 10);
});
