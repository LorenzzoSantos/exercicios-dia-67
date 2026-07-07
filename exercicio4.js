const prompt = require("prompt-sync")();

console.log("Escolha uma opção:\n 1 - Ver mensagem de boas-vindas\n 2 - Ver a data de hoje\n 3 - Ver mensagem de despedida")


let opcao = prompt("selecione uma opção: ");

switch (parseInt(opcao)) {
    case 1:
        console.log(("Eaí pai do 67, chega maixx"));
        break;
    case 2:
        console.log(("A data de hoje é a que eu quiser pai (06/07)"));
        break;
    case 3:
        console.log(("Valeu aí meu, good morning que se fala né, aquele tchau japonês"));
        break;
    default:
        console.log(("Opção inválida animal, escreve direito aí se não us guri vai te pegar blz, fica esperto aí pai, chegou agora e já quer pisar forte? chega de pantufa meu, os guri são brabo e vão te avacalhar.\n -- Tente Novamente! --"));
}