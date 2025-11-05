
/*
  ejercicio: bingo
  autor: victor jaimes
  fecha:30 sept 2025
*/

//  DECLARAR VARIABLES
let bingo = [];
let numero = 2; 
let tabla = "";
let j = [];



// Generar matriz 
for (let fila = 0; fila < 5; fila++) {
  bingo[fila] = []; 
  for (let col = 0; col < 5; col++) {
    bingo[fila][col] = 2 + fila * 2 +
    col * 10;

  }
}
//matriz

for (let fila of bingo) {
  tabla += "<tr>";
  for (let num of fila) {
    tabla += `<td>${num}</td>`;
  }
  tabla += "</tr>";
}
tabla += "</table>";
 

// Mostrar la matriz en consola
console.table(bingo);

let J = [bingo[0][4], bingo[1][4], bingo[2][4], bingo[3][4], bingo[4][4], bingo[4][3], bingo[4][2] ]
console.log("J:", J);


for (let J of bingo) {
  tabla += "<tr>";
  for (let J of bingo) {
    tabla += `<td>${J}</td>`;
  }
  tabla += "</tr>";
}
tabla += "</table>";
console.table(J);

let L = [bingo[0][0], bingo[1][0], bingo[2][0], bingo[3][0], bingo[4][0], bingo[4][1], bingo[4][2] ]
console.log("L:", L);

for (let L of bingo) {
  tabla += "<tr>";
  for (let L of bingo) {
    tabla += `<td>${L}</td>`;
  }
  tabla += "</tr>";
}
tabla += "</table>";
console.table(L);

let I = [bingo[0][0], bingo[0][1], bingo[0][2], bingo[0][3],bingo[0][4],bingo[1][2], 
bingo[2][2],bingo[3][2], bingo[4][2], bingo[4][0], bingo[4][1],bingo[4][3],bingo[4][4] ]
console.log("I:", I);

for (let I of bingo) {
  tabla += "<tr>";
  for (let I of bingo) {
    tabla += `<td>${I}</td>`;
  }
  tabla += "</tr>";
}
tabla += "</table>";
console.table(I);

let X = [bingo[0][0], bingo[1][1], bingo[2][2], bingo[3][3], bingo[4][4],
 bingo[0][4], bingo[1][3], bingo[2][2], bingo[3][1],bingo[4][0] ]
 console.log("X:", X);

 for (let X of bingo) {
  tabla += "<tr>";
  for (let X of bingo) {
    tabla += `<td>${X}</td>`;
  }
  tabla += "</tr>";
}
tabla += "</table>";
console.table(X);


// Columna B
let colB = bingo.map(fila => fila[0]); 
console.log("B:", colB); // [2, 4, 6, 8, 10]

// Columna I
let colI = bingo.map(fila => fila[1]); 
console.log("I:", colI); // [12, 14, 16, 18, 20]

// Columna N
let colN = bingo.map(fila => fila[2]); 
console.log("N:", colN); // [22, 24, 26, 28, 30]

// Columna G
let colG = bingo.map(fila => fila[3]); 
console.log("G:", colG); // [32, 34, 36, 38, 40]

// Columna O
let colO = bingo.map(fila => fila[4]); 
console.log("O:", colO); // [42, 44, 46, 48, 50]                }