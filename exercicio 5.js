const prompt = require("prompt-sync")();

function boasVindas() {
    console.log("Eaí pai do 67, chega maixx");
}

function mostrarData() {
    console.log("A data de hoje é a que eu quiser pai (06/07)");
}

function despedida() {
    console.log("Valeu aí meu, good morning que se fala né, aquele tchau japonês");
}

console.log("--- MENU --- \n1 - Ver mensagem de boas-vindas \n2 - Ver a data de hoje \n3 - Ver mensagem de despedida")

let opcao = prompt("selecione uma opção: ");

switch (parseInt(opcao)) {
    case 1:
        boasVindas();
        break;
    case 2:
        mostrarData();
        break;
    case 3:
        despedida();
        break;
    default:
        console.log("\nOpção inválida animal, escreve direito aí se não us guri vai te pegar blz");
        break;
}