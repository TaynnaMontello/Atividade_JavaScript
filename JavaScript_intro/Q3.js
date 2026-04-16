// Escreva um programa Javascript que conta quantos números são pares e quantos são ímpares, 
// dado um array de números inteiros. Considere que zero é par. Use a construção for... of.
const numeros = [0,1,2,3,4,5,6,7,8,9,10];

let pares = 0;
let impares = 0;

for (const numero of numeros) {
    if (numero % 2 === 0) {
        pares++;
    } else {
        impares++;
    }
}

console.log(`Array: [${numeros}]`);
console.log("Quantidade de números pares:", pares);
console.log("Quantidade de números ímpares:", impares);