
function calcularAceleracion(fuerza, masa) {
  
  let aceleracion = fuerza / masa;

  console.log("Fuerza (N):", fuerza);
  console.log("Masa (kg):", masa);
  console.log("Aceleración (m/s²):", aceleracion.toFixed(2));

  
  if (aceleracion >= 5) {
    console.log("La aceleración es ALTA ");
  } else {
    console.log("La aceleración es BAJA ");
  }
}

let fuerza = 40;  
let masaObjeto = 8; 
calcularAceleracion(fuerza, masaObjeto);