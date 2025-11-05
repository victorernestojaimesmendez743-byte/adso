 //Ejercicio 1: Fuerza Resultante
console.log("Ejercicio 1: Cálculo de la Fuerza Resultante (Segunda Ley de Newton)");

let n1 = parseInt(prompt("¿Cuántos cálculos de fuerza deseas realizar?"));

for (let i = 1; i <= n1; i++) {
  let m = parseFloat(prompt((${i}) Ingresa la masa (kg):));
  let a = parseFloat(prompt((${i}) Ingresa la aceleración (m/s²):));
  let F = m * a;
  console.log(Cálculo ${i}: F = m * a = ${m} * ${a} = ${F.toFixed(2)} N);
}

