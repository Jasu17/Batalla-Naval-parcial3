// ─── Módulo de tablero ─────────────────────────────────────────────────────

// Crea una matriz 10x10 de celdas y la agrega al DOM
function createMatrix(boardType, matrixType, func, type) {
    for (let i = 0; i < 10; i++) {
        let list = [];
        let row  = document.createElement("div");
        boardType.appendChild(row);
        row.className = "myRow";

        for (let j = 0; j < 10; j++) {
            let grid       = document.createElement("div");
            grid.className = "grid";
            grid.id        = i + "," + j + "," + type;
            grid.addEventListener("click", func);
            row.appendChild(grid);
            list.push("");
        }
        matrixType.push(list);
    }
}

// Crea los elementos visuales (horizontal/vertical) para cada barco
function createShipElements() {
    const position = document.querySelectorAll(".position");
    for (let i = 0; i < position.length; i++) {
        let horizontal       = document.createElement("div");
        horizontal.className = "horizontal " + i;
        horizontal.addEventListener("click", selectShip);
        position[i].appendChild(horizontal);

        let vertical       = document.createElement("div");
        vertical.className = "vertical " + i;
        vertical.addEventListener("click", selectShip);
        position[i].appendChild(vertical);
    }
}
