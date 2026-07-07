const prompt = require("prompt-sync")();

let idade = Number(prompt("Digite sua idade: "));

function EMDI (idade) {
    if (idade < 18) {
        return false
    } else {
        return true
    }
}

console.log(EMDI(idade))