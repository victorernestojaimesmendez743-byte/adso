/*
titulo: area de tres cuadrados
autor: Victor J
fecha: 22 de sep del 2025
*/

// definir variables

let sideSquareOne= 2;
let sideSquareTwo=1;
let sideSquareThree=5;
let areaSideSquareOne;
let areaSideSquareTwo;
let areaSideSquareThree;
let area;

// procesos

areaSideSquareOne = sideSquareOne * sideSquareOne;
areaSideSquareTwo = sideSquareTwo * sideSquareTwo;
areaSideSquareThree = sideSquareThree * sideSquareThree

// condicional

if(areaSideSquareOne==areaSideSquareTwo && areaSideSquareOne==areaSideSquareThree){
                      console.log('todas las areas son iguales');
}

else if( areaSideSquareOne>areaSideSquareTwo && areaSideSquareTwo==areaSideSquareThree ) {
                         console.log('el area uno es el as grande');
}

else if( areaSideSquareTwo> areaSideSquareOne && areaSideSquareOne==areaSideSquareThree ) {
                        console.log('el area dos es el mas grande');
}

else {
                console.log('el area tres es el mas grande');
}