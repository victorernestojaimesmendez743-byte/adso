/*
 * Descripcion: Tabla de multiplicar del nueve
 * Autor: victor
 * Fecha: 30-09-2025
 */

// Matriz para guardar las tablas del 1 al 9

let tablaMatriz= [];
let tabla;
let multiplicar;

for (tabla = 1; tabla < 10; tabla++) {
    let multiplicador = [];
    for (let numero = 1; numero <= 10; numero++) {
        multiplicar = numero * tabla;
        multiplicador.push(multiplicar);
    }
    tablaMatriz.push(multiplicador);
}

console.log(tablaMatriz);

// imprimiendo la matriz
for (tabla = 0; tabla < tablaMatriz.length; tabla++) {
    console.log(`tabla del ${tabla + 1}`);
    for (numero = 0; numero < tablaMatriz.length; numero++) {
        console.log(`${tablaMatriz}`);
        if (tablaMatriz % 2 == 0) {
            console.log('es par');
        } else {
            console.log('es impar');
        }
    }
    let suma = tablaMatriz.map((fila) => 
        fila.map((valor, numero) => valor + tablaMatriz)
    );
    console.log(`suma: ${suma}`);
    console.log('-----------------------');
}