// Ejercicio 5: Tensión en una Cuerda// 

let n5 = parseInt(prompt("¿Cuántos objetos con cuerda deseas calcular?"));

for (let i = 1; i <= n5; i++) {
  let masaT = parseFloat(prompt(($ {i}) ingresa la  masa (kg):));
  let acelT = parseFloat(prompt(($ {i}) Ingresa la aceleración (m/s²):));
  let tension = masaT * (g + acelT);
  alert(Tensión ${i}: T = m * (g + a) = ${masaT} * (${g} + ${acelT}) = ${tension.toFixed(2)} N);
}
