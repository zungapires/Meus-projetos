const prompt = require("prompt-sync")();// condicionais.js

let numero1 = Number (prompt ("digite a primeira nota"))
let numero2 = Number (prompt ("digite a segunda nota"))

let resultado = (numero1 + numero2) /2;

if (resultado < 10) {
    console.log("Reprovado com " + resultado + " valores.");
} else if (resultado >= 10 && resultado < 13.5) {
    console.log("Aprovado para o exame com " + resultado + " valores");
} else if (resultado >= 13.5) {
   console.log("Dispensado com " + Math.round(resultado) + " valores!");
}
