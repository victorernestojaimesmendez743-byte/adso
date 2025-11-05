/*
  ejercicio: fuerza 
  autor: Victor J
  fecha: 23 sept 2025
*/

//declarar variable

let mass=prompt("enter mass");
let acceleration=prompt("enter acceleration");
let force;
let totalForce;
let count;


//procesos

count=0;
totalForce=0;


while (mass>0 && acceleration>0) {

   force=mass*acceleration;

   totalForce=force+totalForce;
   count=count+1;

   console.log("calculation: " + count + " force: "+ totalForce)
   
   mass=prompt("enter mass");
   acceleration=prompt("enter acceleration");

}

//imprimir

console.log("the total force is equal: "+totalForce);
console.log("calculations performed: "+count);