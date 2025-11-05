// Diccionarios de objetos
const lista = [
  { make: 'Nokia', model: 216, color: 'Black' },
  { make: 'Mi Max', model: 2, color: 'Gold' },
  { make: 'Samsung', model: 7, color: 'Blue' }
];

// Clave
const key = 'model';

// Función de ordenamiento usando arrow function
const ordenarPorKey = (arr, key) => 
  arr.sort((a, b) => a[key] - b[key]);

// Resultado
const resultado = ordenarPorKey(lista, key);
console.log(resultado);
