let notas= [2, 3, 5, 8, 10, 12, 15, 18, 20, 22, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 100];
let soma = 0;

for (let repeticao = 0; repeticao < notas.length; repeticao++) {
    soma += notas[repeticao];

}

console.log("A soma das notas é: " + soma);