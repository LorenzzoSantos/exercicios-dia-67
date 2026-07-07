const prompt = require("prompt-sync")();

let opcao = ""
do {
    console.log("\n-- Escolha uma Opção --\n1 - Somar dois Números\n2 - Verificar par ou ímpar\n0 - Sair")
    opcao = prompt("selecione uma opção: ");

    switch (parseInt(opcao)) {
        case 1:
            let opcaoS1 = Number(prompt("Fala um número aí meu: "));
            let opcaoS2 = Number(prompt("Fala mais um aí meu: "));

            console.log("A soma deles é ", opcaoS1 + opcaoS2);
            break;
        case 2:
            let opcaoIP = Number(prompt("Fala um número aí meu: "));

            if (opcaoIP % 2 == 0) {
                console.log("É par paizão")
            } else {
                console.log("É ímpar meu")
            }
            break;
        case 0:
        console.log(("\nTchau meu! Te larga pai"));
        break;
        default:
        console.log("\nOpção inválida animal")
        }
} while (opcao != 0)