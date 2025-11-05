// Ejercicio 3: Peso en Diferentes Planetas

let masa = parseFloat(prompt("Ingresa la masa del objeto (kg):"));
let planetas = [
  { nombre: "Tierra", g: 9.8 },
  { nombre: "Marte", g: 3.7 },
  { nombre: "Júpiter", g: 24.8 },
  { nombre: "Luna", g: 1.6 }
];

for (let planeta of planetas) {
  let peso = masa * planeta.g;
  alert(En ${planeta.nombre}, el peso es: ${peso.toFixed(2)} N);
}
