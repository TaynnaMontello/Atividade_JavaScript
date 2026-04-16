// Reescreva o programa da questão Q4 com funções específicas de validação para cada campo 
// (validarNome, validarIdade, validarFoiADisney).  Caso um valor seja inválido, lance uma 
// exceção dentro da própria função de validação (use throw).
const pessoa = {
    nome: "Esaú Querido",
    idade: 34,
    FoiADisney: true
};

function validarNome(nome) {
    if (typeof nome !== "string") {
        throw "Nome inválido";
        // se no campo de nome tiver outro tipo sem ser string
    }
}

function validarIdade(idade) {
    if (typeof idade !== "number" || idade < 0) {
        throw "Idade inválida"; 
        // se a idade estiver entre aspas, ex: '34' 
    }
}

function validarFoiADisney(valor) {
    if (typeof valor !== "boolean") {
        throw "Valor de Disney inválido";
        // se a resposta booleana estiver entre aspas, ex: 'true'
    }
}

try {
    validarNome(pessoa.nome);
    validarIdade(pessoa.idade);
    validarFoiADisney(pessoa.FoiADisney);

    console.log(pessoa.nome);
    console.log(pessoa.idade);
    console.log(pessoa.FoiADisney);

} catch (erro) {
    console.log("Erro:", erro);
}