/* 
       Titulo: mayoredad
        Autor: Victor J
       Fecha: 22 sept 2025 
*/

let birtOfDate=2006;
let currentDate=2025;
let age; 
let description;

age =  currentDate- birtOfDate;

if(age>17){
   description='is of legal age; '+age
}
else{
    description='is a minor;'+age
}

console.log(description)