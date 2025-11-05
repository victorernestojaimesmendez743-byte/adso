
function calcularFuerza(masa, aceleracion) {
  let fuerza = masa * aceleracion; 
  console.log("Masa (kg):", masa);
  console.log("Aceleración (m/s²):", aceleracion);
  console.log("Fuerza calculada (N):", fuerza);

  if (fuerza >= 100) {
    console.log("La fuerza es ALTA ");
  } else {
    console.log("La fuerza es BAJA ");
  }
}

let masa = 12;        
let aceleracion = 9;  
calcularFuerza(masa, aceleracion);