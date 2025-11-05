/* */
function calcularNotaFinal(nota1, nota2, nota3) {
 
  let n1 = nota1 * 0.20;
  let n2 = nota2 * 0.35;
  let n3 = nota3 * 0.45;


  let notaFinal = n1 + n2 + n3;

  console.log("Nota 1 (20%):", n1.toFixed(2));
  console.log("Nota 2 (35%):", n2.toFixed(2));
  console.log("Nota 3 (45%):", n3.toFixed(2));
  console.log("Nota Final:", notaFinal.toFixed(2));

  if (notaFinal > 4.5) {
    console.log("Clasificación: Nota Superior ");
  } else if (notaFinal >= 3.5 && notaFinal <= 4.5) {
    console.log("Clasificación: Nota Buena ");
  } else if (notaFinal >= 3 && notaFinal < 3.5) {
    console.log("Clasificación: Nota Media ");
  } else {
    console.log("Clasificación: Nota Mala ");
  }
}

let nota1 = 4.2;
let nota2 = 3.8;
let nota3 = 4.5;

calcularNotaFinal(nota1, nota2, nota3);