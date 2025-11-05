function calcularFriccion(masa, mu, g) {
  let friccion = mu * masa * g;

  console.log("Fuerza de fricción:", friccion.toFixed(2), "N");

  if (friccion > 50) {
    console.log("La fricción es ALTA ");
  } else {
    console.log("La fricción es BAJA ");
  }
}


calcularFriccion(10, 0.4, 9.81);