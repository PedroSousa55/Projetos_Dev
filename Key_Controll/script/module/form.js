// variaveis do meu formulario
// declarada vazias para minhas duas funçoes usarem

//so vai receber valor quando o fomulario for chamado

let selectSetor;
let selectSala;
let inputResponsavel;
let inputManha;
let inputTarde;
let inputNoite;
let inputRetirada;
let inputEntr;

//o fomulario cria todos os elementos do formulario

export function formulario() {
  const form = document.createElement("form");

  const divSetor = document.createElement("div");
  divSetor.className = "select_setor";

  const labelSetor = document.createElement("label");
  labelSetor.innerText = "Setor:";
  selectSetor = document.createElement("select");

  const optionPadraoSetor = document.createElement("option");
  optionPadraoSetor.setAttribute("disabled", "");
  optionPadraoSetor.setAttribute("selected", "");
  optionPadraoSetor.innerText = "Escolha uma Opçao";

  const optionsTi = document.createElement("option");
  optionsTi.setAttribute("value", "TI");
  optionsTi.innerText = "TI";

  const optionRh = document.createElement("option");
  optionRh.setAttribute("value", "RH");
  optionRh.innerText = "RH";

  const optionFinanc = document.createElement("option");
  optionFinanc.setAttribute("value", "Financeiro");
  optionFinanc.innerText = "Financeiro";

  const optionProd = document.createElement("option");
  optionProd.setAttribute("value", "Produção");
  optionProd.innerText = "Produção";

  const divSala = document.createElement("div");
  divSala.className = "select_sala";

  const labelSala = document.createElement("label");
  labelSala.innerText = "Sala:";

  selectSala = document.createElement("select");

  const optionPadraoSala = document.createElement("option");
  optionPadraoSala.setAttribute("disabled", "");
  optionPadraoSala.setAttribute("selected", "");
  optionPadraoSala.innerText = "Escolha uma Opçao";

  const optionSalaTI = document.createElement("option");
  optionSalaTI.setAttribute("value", "Sala TI-1");
  optionSalaTI.innerText = "Sala TI-1";

  const optionSalaRH = document.createElement("option");
  optionSalaRH.setAttribute("value", "Sala RH-1");
  optionSalaRH.innerText = "Sala RH-1";

  const optionSalaProd = document.createElement("option");
  optionSalaProd.setAttribute("value", "Sala Prod-1");
  optionSalaProd.innerText = "Sala Prod-1";

  const optionSalaFinanc = document.createElement("option");
  optionSalaFinanc.setAttribute("value", "Sala Financ-1");
  optionSalaFinanc.innerText = "Sala Financ-1";

  const divResponsavel = document.createElement("div");
  divResponsavel.className = "input_respon";
  const labelResponsavel = document.createElement("label");
  labelResponsavel.innerText = "Responsavel:";
  inputResponsavel = document.createElement("input");
  inputResponsavel.setAttribute("type", "text");

  const divTurno = document.createElement("div");
  divTurno.className = "input_turno";
  const labelManha = document.createElement("label");
  labelManha.innerText = "Manhã:";
  inputManha = document.createElement("input");
  inputManha.setAttribute("type", "radio");
  inputManha.setAttribute("name", "turno");
  inputManha.setAttribute("value", "manha");

  const labelTarde = document.createElement("label");
  labelTarde.innerText = "Tarde:";
  inputTarde = document.createElement("input");
  inputTarde.setAttribute("type", "radio");
  inputTarde.setAttribute("name", "turno");
  inputTarde.setAttribute("value", "tarde");

  const labelNoite = document.createElement("label");
  labelNoite.innerText = "Noite:";
  inputNoite = document.createElement("input");
  inputNoite.setAttribute("type", "radio");
  inputNoite.setAttribute("name", "turno");
  inputNoite.setAttribute("value", "noite");

  const divHorario = document.createElement("div");
  divHorario.className = "input_horario";

  const divRetirada = document.createElement("div");
  divRetirada.className = "divRetirada";
  const labelRetirada = document.createElement("label");
  labelRetirada.innerText = "Horario de Retirada:";
  inputRetirada = document.createElement("input");
  inputRetirada.setAttribute("type", "time");

  const divEntrega = document.createElement("div");
  divEntrega.className = "divEntrega";
  const labelEntrega = document.createElement("label");
  labelEntrega.innerText = "Horario de Entrega:";
  inputEntr = document.createElement("input");
  inputEntr.setAttribute("type", "time");

  const divButton = document.createElement("div");
  divButton.className = "btn-cadastrar";
  const btn_Cadastrar = document.createElement("button");
  btn_Cadastrar.innerText = "Cadastrar";

  const divSelects = document.createElement("div");
  divSelects.className = "selects";

  divSelects.append(divSetor, divSala);

  divSetor.append(labelSetor, selectSetor);
  selectSetor.append(
    optionPadraoSetor,
    optionsTi,
    optionRh,
    optionFinanc,
    optionProd,
  );

  divSala.append(labelSala, selectSala);
  selectSala.append(
    optionPadraoSala,
    optionSalaTI,
    optionSalaRH,
    optionSalaProd,
    optionSalaFinanc,
  );

  divResponsavel.append(labelResponsavel, inputResponsavel);

  labelManha.appendChild(inputManha);
  labelTarde.appendChild(inputTarde);
  labelNoite.appendChild(inputNoite);
  divTurno.append(labelManha, labelTarde, labelNoite);

  divRetirada.append(labelRetirada, inputRetirada);
  divEntrega.append(labelEntrega, inputEntr);

  divHorario.append(divRetirada, divEntrega);

  divButton.appendChild(btn_Cadastrar);

  form.append(divResponsavel, divSelects, divTurno, divHorario, divButton);
  //entrega o formulario ao main.js
  return form;
}

//o valorform ler os valores q o usuario preencheu
export function valorForm() {
  const turnoSelect = document.querySelector("[name=turno]:checked");
  //e retorna em objeto
  //ele vai ser nosso o registro q vai ser salvo no local storege
  return {
    setor: selectSetor.value,
    sala: selectSala.value,
    responsavel: inputResponsavel.value,
    turno: turnoSelect ? turnoSelect.value : null,
    horaretirada: inputRetirada.value,
    horaentrega: inputEntr.value,
  };
}
