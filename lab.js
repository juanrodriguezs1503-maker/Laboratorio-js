//1. Variables y Tipos de Datos
//Ejercicio 1

let nombre = "Juan Camilo Rodriguez";
let edad = 20;
let esEstudante = true;

console.log("Dime tu nombre: ",nombre);
console.log("Dime tu edad: ", edad);
console.log("esEstudante: ", esEstudante)


//Ejercicio 2

let vari_sin_valor;
let vari_nula = null;

console.log(vari_sin_valor);
console.log(vari_nula);


//2. Ingreso de Datos por Teclado
// Ejercicio 3

const prompt = require("prompt-sync")();
let ano_de_nacimiento = Number(prompt("Ingresa el año en que naciste: "));
let ano_actual = Number(2025);
let edad = ano_actual - ano_de_nacimiento

console.log("Tu edad es: ", edad)


// ejercicio 4

const prompt = require("prompt-sync")();
let num1 = Number(prompt("pon el numero que deseas: "));
let num2 = Number(prompt("ingresa el segundo valor: "));
let suma = num1 + num2

console.log("Suma: ",suma)


//3. Condicional if
//ejercicio 1

const prompt = require("prompt-sync")();
let edad = Number(prompt("Ingresa tu edad: "));

if (edad >= 18) {
    console.log("Puedes ingresar.");
}
else {
    console.log("No puedes ingresar.");
}

// ejercicio 2

const prompt = require("prompt-sync")();
let numero = Number(prompt("Ingresa el numero: "));

if (numero > 0) {
    console.log("El numero es positivo");
}
else if (numero < 0) {
    console.log("El numero es negativo");
}
else (console.log("Es cero"))


//4. Bucle while
// ejercicio 1

const prompt = require("prompt-sync")();

let numero = Number(prompt("Ingresa el numero que desees: "));
let contador = 1

while (contador <= numero) {
    console.log(contador);
    contador++;
}

//ejercicio 2

const prompt = require("prompt-sync")();
let contraseña = prompt("Ingresa la contraseña: ");

while (contraseña !== "1234") {

    console.log("contraseña incorrecta");
    let contraseña = prompt("Ingresa la contraseña de nuevo: ");
    break;

} 


(console.log("contraseña correcta"))


//5. Bucle for
// ejercicio 1


for (let i = 1; i <= 10; i++){
    console.log("numero:", i)
}

    
//ejercicio 2

const prompt = require("prompt-sync")();
let number = Number(prompt("Ingresa el numero: "));

for (let i = 1; i <= 10; i++){
    console.log("resultado: ", (number*i))
}