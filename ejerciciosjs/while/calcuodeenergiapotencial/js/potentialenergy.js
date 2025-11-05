/*
Titulo: Cálculo de la Energía Potencial Gravitatoria
Autor: Victor J
Fecha: 24 de septiembre 2025
*/

// Declaración de variables
let mass;
let height;
let Epg;
let gravity = 9.81; 
let sumEpg = 0;
let count = 0;

// Procesos
while (true) {
    mass = parseFloat(prompt("Ingrese la masa del objeto (kg):"));
    height = parseFloat(prompt("Ingrese la altura (m):"));

    if (height < 0) {
        break; // termina si la altura es negativa
    }

    // Cálculo de la energía potencial
    Epg = mass * gravity * height;

    // Acumuladores
    sumEpg += Epg;
    count++;

    // Mostrar resultado parcial
    console.log("Calculo " + count + ": Epg = " + Epg + " J");
}

// Resultados finales
console.log("--- Resultados finales ---");
console.log("Suma total de energía potencial: " + sumEpg + " J");
console.log("Número de cálculos realizados: " + count);