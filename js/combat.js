// ─── Módulo de combate ─────────────────────────────────────────────────────

// Verifica el disparo del jugador sobre el tablero del PC
function checkShot(event) {
    let grid   = event.target;
    let gridID = grid.id.split(",");
    let x      = parseInt(gridID[0]);
    let y      = parseInt(gridID[1]);

    if (matrixAttack[x][y] === "ship") {
        alert("Muy bien, acertaste. Vuelve a jugar");
        matrixAttack[x][y] = "hit";
        document.getElementById(x + "," + y + "," + "pc").className += " hit";
        checkWinner(matrixAttack, "player");
    } else {
        alert("Mal! tu disparo cayó al agua");
        matrixAttack[x][y] = "miss";
        document.getElementById(x + "," + y + "," + "pc").className += " miss";
        shotPc();
    }
}

// Disparo aleatorio del PC sobre el tablero del jugador
function shotPc() {
    let x = Math.floor(Math.random() * Math.floor(10));
    let y = Math.floor(Math.random() * Math.floor(10));

    if (matrix[x][y] === "ship") {
        alert("Ops! te han disparado");
        matrix[x][y] = "hit";
        document.getElementById(x + "," + y + "," + "player").className += " hit";
        checkWinner(matrix, "pc");
        return shotPc();
    } else if (matrix[x][y] === "hit" || matrix[x][y] === "miss") {
        return shotPc();
    } else {
        alert("El disparo del pc cayó al agua");
        matrix[x][y] = "miss";
        document.getElementById(x + "," + y + "," + "player").className += " miss";
    }
}

// Revisa si algún jugador ha ganado (no quedan barcos en la matriz)
function checkWinner(matrix, player) {
    for (let i = 0; i < 10; i++) {
        let arraychecked = matrix[i].filter((index) => { return index === "ship"; });
        if (arraychecked.length > 0) {
            return;
        }
    }
    if (player === "pc") {
        alert("Ha ganado el PC");
    } else {
        alert("GANASTE!!!");
    }
}
