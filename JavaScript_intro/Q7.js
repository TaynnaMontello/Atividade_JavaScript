// Reescreva o programa da questão Q2 de maneira que ele valide se o tipo da variável n é inteiro. 
// Caso não seja, lance uma exceção (use throw).
let numero = 3.5;

try {
    if (typeof numero !== "number" || numero % 1 !== 0) {
        throw new Error("O valor deve ser inteiro");
    }

    for (let i = 0; i <= 10; i++) {
        console.log(numero * i);
    }

} catch (erro) {
    console.log("Erro:", erro.message);
}