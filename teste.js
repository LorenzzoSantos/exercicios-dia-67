const prompt = require("prompt-sync")();

let a = Number(prompt("Digite um número: "));
let b = Number(prompt("Digite outro número: "));
let operacao = prompt("Digite uma operação: ");

function calcular(a, b, operacao) {
    // Usando o operador || (OU) para verificar ambas as condições corretamente
    if (operacao === "Adicao" || operacao === "adicao") {
        return a + b;
    } else if (operacao === "Subtracao" || operacao === "subtracao") {
        return a - b;
    } else if (operacao === "Multiplicacao" || operacao === "multiplicacao") {
        return a * b;
    } else if (operacao === "Divisao" || operacao === "divisao") {
        return a / b;
    } else {
        return "Opção inválida!";
    }
}

console.log(calcular(a, b, operacao));