const listaOriginal = [
    {'make': 'Nokia', 'model': 216, 'color': 'Black'},
    {'make': 'Mi Max', 'model': 2, 'color': 'Gold'},
    {'make': 'Samsung', 'model': 7, 'color': 'Blue'}
];

const keyParaOrdenar = 'model';

// Función de Orden Superior que crea una función de comparación basada en una clave.
const crearComparador = (key) => (a, b) => {
    const valorA = a[key];
    const valorB = b[key];

    if (valorA < valorB) {
        return -1;
    }
    if (valorA > valorB) {
        return 1;
    }
    return 0;
};

// Se usa el operador de propagación (...) para crear una copia y mantener la inmutabilidad.
const listaOrdenada = [...listaOriginal].sort(crearComparador(keyParaOrdenar));

console.log("--- Problema 2: Ordenar Lista de Diccionarios ---");
console.log("Key de ordenamiento:", keyParaOrdenar);
console.log("Lista Original:", listaOriginal);
console.log("-----------------------------------------------");
console.log("Salida (Lista Ordenada):");
console.log(listaOrdenada);