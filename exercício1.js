const prompt = require("prompt-sync")();

let nome = prompt("Digite seu nome: ");

function saudacao (nome) {
    return console.log(`Olá ${nome}! Bem vindo(a).`)
}

saudacao(nome)