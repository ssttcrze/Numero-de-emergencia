function servico(){
let servico
servico=parseInt(document.getElementById("txtserv").value)

switch (servico) {
  case 1:
    servico = "Polícia Militar";
    resultado.innerHTML = "O telefone da Polícia Militar é 190";
    break;
  case 2:
    servico = "Bombeiros";
    resultado.innerHTML = "O telefone dos Bombeiros é 193";
    break;
  case 3:
    servico = "SAMU";
    resultado.innerHTML = "O telefone do SAMU é 192";
    break;
  case 4:
    servico = "Defesa Civil";
    resultado.innerHTML = "O telefone da Defesa Civil é 199";
    break;
  case 5:
    servico = "Polícia Civil";
    resultado.innerHTML = "O telefone da Polícia Civil é 197";
    break;
  case 6:
    servico = "Delegacia do Turista";
    resultado.innerHTML = "O telefone da Delegacia do Turista é (21) 2332-2924";
    break;
  case 7:
    servico = "Disque Denúncia";
    resultado.innerHTML = "O telefone do Disque Denúncia é (21) 2253-1177";
    break;
  case 8:
    servico = "Central de Atendimento à Mulher";
    resultado.innerHTML = "O telefone da Central de Atendimento à Mulher é 180";
    break;
  case 9:
    servico = "Direitos Humanos";
    resultado.innerHTML = "O telefone dos Direitos Humanos é 100";
    break;
  case 10:
    servico = "Procon";
    resultado.innerHTML = "O telefone do Procon é 151";
    break;
  case 11:
    servico = "HemoRio";
    resultado.innerHTML = "O telefone do HemoRio é (21) 2332-8611";
    break;
  case 12:
    servico = "Detran";
    resultado.innerHTML = "O telefone do Detran é (21) 3460-4040";
    break;
  case 13:
    servico = "Disque Ambiente";
    resultado.innerHTML = "O telefone do Disque Ambiente é (21) 2334-7910";
    break;
  default:
    resultado.innerHTML = "Opção inválida. Escolha um serviço de 1 a 13.";
}

}

