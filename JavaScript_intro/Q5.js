// Escreva um programa Javascript que cadastre os mesmos dados de uma pessoa como na questão Q4: 
// nome (string), idade (int), já foi à Disney (booleano). Os dados agora devem ser representados
// como uma matriz 3x2 (array de arrays), onde cada linha é uma lista com nome e valor do atributo. 
// Tanto as chaves quanto os dados devem ser exibidos dentro de um laço for... in.

const pessoa = [
    ["Nome", "Esaú Querido"],
    ["Idade", 34],
    ["Já foi à Disney", true]
];

console.log("--- Dados do Meu Querido (Matriz 3x2) ---");

for (let dados in pessoa) {
    let caract = pessoa[dados][0];
    let valor = pessoa[dados][1];
    
    console.log(`${caract}: ${valor}`);
}