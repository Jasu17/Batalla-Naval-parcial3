// ─── Punto de entrada principal ────────────────────────────────────────────

const board       = document.querySelector("#board");
const boardAttack = document.querySelector("#boardAttack");

// Inicializa el juego: crea tablero del jugador y los elementos de barcos
createMatrix(board, matrix, selectPosition, "player");
createShipElements();

// Botón "Empezar juego": genera tablero de ataque y posiciona barcos del PC
function startGame() {
    createMatrix(boardAttack, matrixAttack, checkShot, "pc");
    selectPositionRandom();
    document.querySelector("#button").disabled = true;
}
