
function compararFuerzaGravitacional(masa1, masa2) {
  const g = 9.81;

  let fuerza1 = masa1 * g;
  let fuerza2 = masa2 * g;

  console.log("Masa 1:", masa1, "kg → Fuerza:", fuerza1.toFixed(2), "N");
  console.log("Masa 2:", masa2, "kg → Fuerza:", fuerza2.toFixed(2), "N");

  if (fuerza1 > fuerza2) {
    console.log("El cuerpo 1 ejerce mayor fuerza gravitacional ");
  } else if (fuerza2 > fuerza1) {
    console.log("El cuerpo 2 ejerce mayor fuerza gravitacional ");
  } else {
    console.log("Ambos cuerpos ejercen la misma fuerza gravitacional ");
  }
}

let masa1 = 8;  
let masa2 = 10;  
compararFuerzaGravitacional(masa1, masa2);