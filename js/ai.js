// ─── Módulo de IA (barcos del PC) ─────────────────────────────────────────

// Coloca todos los barcos del PC en posiciones aleatorias
function selectPositionRandom() {
    for (let i = 0; i < quantityShipPC.length; i++) {
        while (quantityShipPC[i] > 0) {
            random(i);
            quantityShipPC[i] -= 1;
        }
    }
}

// Verifica si el barco cabe en la posición y eje dados
function checkPosition(pos, axis, size) {
    if (shipRandom.position === pos) {
        if ((axis + (size - 1)) < 10) {
            return true;
        } else {
            return false;
        }
    }
}

// Genera y coloca un barco del PC en una posición aleatoria válida
function random(i) {
    shipRandom.position = positionArray[Math.floor(Math.random() * Math.floor(positionArray.length))];
    shipRandom.x        = Math.floor(Math.random() * Math.floor(10));
    shipRandom.y        = Math.floor(Math.random() * Math.floor(10));

    if (checkPosition("horizontal", shipRandom.y, sizeShip[i])) {
        for (let j = shipRandom.y; j < (shipRandom.y + sizeShip[i]); j++) {
            if (matrixAttack[shipRandom.x][j] === "ship") {
                return random(i);
            }
        }
        for (let j = shipRandom.y; j < (shipRandom.y + sizeShip[i]); j++) {
            matrixAttack[shipRandom.x][j] = "ship";
        }
    } else if (checkPosition("vertical", shipRandom.x, sizeShip[i])) {
        for (let j = shipRandom.x; j < (shipRandom.x + sizeShip[i]); j++) {
            if (matrixAttack[j][shipRandom.y] === "ship") {
                return random(i);
            }
        }
        for (let j = shipRandom.x; j < (shipRandom.x + sizeShip[i]); j++) {
            matrixAttack[j][shipRandom.y] = "ship";
        }
    } else {
        return random(i);
    }
}
