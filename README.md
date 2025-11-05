# Laboratorio 12 - Programación Funcional en JavaScript

Este repositorio contiene las soluciones para el Laboratorio 12 de Teoría de la Computación.

## Cumplimiento de las Instrucciones

*   **Repositorio de GitHub:** Este proyecto está contenido en un repositorio de GitHub.
*   **Lenguaje de Programación:** Se utiliza JavaScript, un lenguaje que soporta paradigmas de programación funcional, cumpliendo con el requisito de no usar Python.
*   **Problema 1 (Teórico):** Las respuestas a las preguntas teóricas se encuentran en la carpeta `Documentacion`, como se solicita.
*   **Video de Demostración:** Se adjunta un enlace al video de YouTube no listado que muestra la ejecución de los programas.

## Video de Demostración

*Enlace al video de YouTube no listado.*

**https://youtu.be/u4muCbcFSrc**

---

## Soluciones a los Problemas de Código

### Problema 2: Ordenar Lista de Diccionarios

**Instrucción:** *Escribir un programa que ordene una lista de diccionarios con respecto a un key indicado, usando funciones lambda.*

**Solución:** El archivo `problema2.js` cumple con este requisito.
*   Utiliza una función de orden superior (`crearComparador`) que toma una `key` y devuelve una función de comparación (una clausura).
*   La función de comparación devuelta es una función anónima (lambda) que `Array.prototype.sort()` utiliza para ordenar la lista de diccionarios según el `model`.
*   Se mantiene la inmutabilidad creando una copia de la lista original con el operador de propagación (`...`).

**Para ejecutar:**
```bash
node problema2.js
```

### Problema 3: Matriz Transpuesta

**Instrucción:** *Se tiene una matriz X (definida como lista de listas). Escribir un programa que calcule la matriz transpuesta XT, usando funciones lambda.*

**Solución:** El archivo `problema3.js` cumple con este requisito.
*   La función `transponerMatriz` utiliza la función de orden superior `Array.prototype.map()` dos veces.
*   La función `map` externa itera sobre los índices de las columnas para construir las nuevas filas.
*   La función `map` interna (una función lambda `fila => fila[j]`) extrae el elemento correcto de cada fila de la matriz original para construir la nueva fila de la matriz transpuesta.
*   El proceso es declarativo y no modifica la matriz original.

**Para ejecutar:**
```bash
node problema3.js
```

### Problema 4: Eliminar Elementos de una Lista

**Instrucción:** *Escribir un programa que elimine elementos indicados de una lista, usando funciones lambda.*

**Solución:** El archivo `problema4.js` cumple con este requisito.
*   La función `eliminarElementos` utiliza la función de orden superior `Array.prototype.filter()`.
*   La función `filter` recibe una función anónima (lambda) `elemento => !setABorrar.has(elemento)` que decide si un elemento debe permanecer en la lista.
*   Para una búsqueda eficiente, los elementos a borrar se convierten en un `Set`. El resultado es una nueva lista que no contiene los elementos especificados.

**Para ejecutar:**
```bash
node problema4.js
```