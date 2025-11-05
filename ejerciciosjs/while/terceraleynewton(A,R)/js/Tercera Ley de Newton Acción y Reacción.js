/*
Titulo: Tercera Ley de Newton Acción y Reacción
Autor: Victor J 
Fecha: 24 de septiembre 2025
*/

// Declaración de variables
let force=prompt("enter force");
let reactionForce;
let count;
let totalForce;

//procesos

totalForce=0;
count=0;

while (force>0){
   reactionForce=force*(-1);

   totalForce=force+totalForce;
   count=count+1

   console.log("the reaction force is: "+reactionForce);

   force=prompt("enter force");

};
    
//imprimir

console.log("the total force is: "+totalForce);
console.log("the count: "+count);