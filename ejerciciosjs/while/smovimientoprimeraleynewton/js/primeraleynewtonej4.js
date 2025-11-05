/*
Titulo: Simulación de Movimiento con la Primera Ley de Newton
Autor: Victor J
Fecha: 24 de septiembre 2025
*/

// Declaración de variables
let mass; 
let force; 
let aceleration;
let speed = 0;
let distance = 0;
let timeMovement = 0;
let distanceTotal = 0;
let time = 1; // intervalo de tiempo = 1 segundo

// Procesos
mass = parseFloat(prompt("Ingrese la masa del objeto (kg):"));

while (true) {
    force = parseFloat(prompt("Ingrese la fuerza aplicada (N):"));

    if (force === 0) {
        break; // termina la simulación si F = 0
    }

    // Calcular aceleración
    aceleration = force / mass;

    // Actualizar velocidad
    speed = speed + aceleration * time;

    // Calcular distancia recorrida en este segundo
    distance = speed * time;

    // Acumuladores
    distanceTotal += distance;
    timeMovement++;