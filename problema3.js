const X = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

/**
 * Calcula la matriz transpuesta de forma declarativa y funcional.
 * @param {Array<Array<number>>} matriz - La matriz original.
 * @returns {Array<Array<number>>} La matriz transpuesta, creada de forma inmutable.
 */
const transponerMatriz = (matriz) => {
    // Itera sobre los índices de las columnas de la matriz original.
    // Cada iteración construye una nueva fila para la matriz transpuesta.
    return matriz[0].map((_, j) => 
        // Para cada columna 'j', mapea sobre las filas de la matriz original para extraer el elemento.
        matriz.map(fila => fila[j])
    );
};

const XT = transponerMatriz(X);

console.log("--- Problema 3: Matriz Transpuesta ---");
console.log("Matriz Original (X):", X);
console.log("--------------------------------------");
console.log("Matriz Transpuesta (XT):");
console.log(XT);