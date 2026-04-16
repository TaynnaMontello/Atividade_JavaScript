// Reescreva o programa da questão Q3 como uma função que receba como parâmetro a lista de números, 
// armazene a quantidade de pares e ímpares em um objeto JSON e retorne-o no final. 
// Caso o número não seja inteiro, lance uma exceção (use throw).
function contar(numeros) {
    let pares = 0;
    let impares = 0;

    for (let num of numeros) {
        if (num % 1 !== 0) {
            throw "Número não inteiro";
        }

        if (num % 2 === 0) {
            pares++;
        } else {
            impares++;
        }
    }

    return { pares, impares };
}

const numeros = [0,1,2,3,4,5,6.9,7,8,9,10];

try {
    let resultado = contar(numeros);
    console.log(`Array: [${numeros}]`);
    console.log("Resultado:", resultado);

} catch (erro) {
    console.log("Erro:", erro);
}