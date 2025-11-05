const listaInicial = ['rojo', 'verde', 'azul', 'amarillo', 'gris', 'blanco', 'negro'];

const elementosABorrar = ['amarillo', 'cafe', 'blanco'];

/**
 * Elimina elementos de una lista de forma inmutable.
 * @param {Array<any>} lista - La lista original.
 * @param {Array<any>} aBorrar - Los elementos a eliminar.
 * @returns {Array<any>} Una nueva lista sin los elementos especificados.
 */
const eliminarElementos = (lista, aBorrar) => {
    // Se convierte la lista de elementos a borrar en un Set para una búsqueda más eficiente (O(1)).
    const setABorrar = new Set(aBorrar);
    
    // Se filtra la lista original, manteniendo solo los elementos que no están en el set.
    return lista.filter(elemento => !setABorrar.has(elemento));
};

const listaRemanente = eliminarElementos(listaInicial, elementosABorrar);

console.log("--- Problema 4: Eliminar Elementos de una Lista ---");
console.log("Lista Remanente:", listaRemanente);
