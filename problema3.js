// Matriz original (lista de listas)
const X = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];

// Función lambda para transponer la matriz
const transpuesta = X[0].map((_, i) => X.map(fila => fila[i]));

// Resultado
console.log(transpuesta);
