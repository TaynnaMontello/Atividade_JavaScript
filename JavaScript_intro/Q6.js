// Reescreva o programa da questão Q1 de maneira que ele valide se o tipo da variável n é numérico (inteiro ou real). 
// Caso não seja, exiba uma mensagem informando o tipo inválido.

let num = 9;

if (typeof num === "number") {

    if (num > 0) {
        console.log("O número", num, "é positivo");
    } 
    else if (num < 0) {
        console.log("O número", num, "é negativo");
    } 
    else {
        console.log("O número", num, "é zero");
    }

} else {
    console.log("Erro: tipo inválido.");
}