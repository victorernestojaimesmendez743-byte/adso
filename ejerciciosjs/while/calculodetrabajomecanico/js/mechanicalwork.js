/*
Titulo: Cálculo del Trabajo Mecánico
Autor: Victor  J
Fecha: 24 de septiembre 2025
*/

// Declaración de variables
let force;
let distance;
let weight;
let sumWeight = 0;
let count = 0;

// Procesos
while (true) {
    force = parseFloat(prompt("Ingrese la fuerza aplicada (N):"));
    distance = parseFloat(prompt("Ingrese la distancia recorrida (m):"));

    if (distance < 0) {
        break; // termina si la distancia es negativa
    }

    // Cálculo del trabajo
    weight = force * distance;

    // Acumuladores
    sumWeight += weight;
    count++;

    // Mostrar resultado parcial
    console.log("Calculo " + count + ": Trabajo = " + weight + " J");
}

// Resultados finales
console.log("--- Resultados finales ---");
console.log("Suma total de trabajo: " + sumWeight + " J");
console.log("Número de cálculos realizados: " + count);