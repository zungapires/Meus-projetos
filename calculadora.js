const prompt = require("prompt-sync")({ sigint: true });
// calculadora.js
function soma (numero1 = 0, numero2 = 0) {
    return numero1 + numero2;
}
function subtracao (numero1 = 0, numero2 = 0) {
    return numero1 - numero2;
}
function multiplicacao (numero1 = 0, numero2 = 0) {
    return numero1 * numero2;
}

function divisao ( numero1 = 0, numero2 = 0)
{
    if (numero2 === 0) {
        return "Divisão por zero não é permitida.";
    }
    return numero1 / numero2;
}

let parametro1 = parseFloat(prompt( "digite o primeiro número"));
let parametro2 = parseFloat(prompt("digite o segundo número"));
let operacao = prompt("Escolha a operação (1=soma, 2=subtração, 3=multiplicação, 4=divisão): ").trim();


if (operacao === "1") {
    console.log("Resultado: " + soma(parametro1, parametro2));
}
else if (operacao === "2") {
  console.log("Resultado: " + subtracao(parametro1, parametro2));
}
else if (operacao === "3") {
    console.log("Resultado: " + multiplicacao(parametro1, parametro2));
}
else if (operacao === "4") {
   console.log("Resultado: " + divisao(parametro1, parametro2));
}
else {
  console.log("Operação inválida. Por favor, escolha uma operação válida.");
}   