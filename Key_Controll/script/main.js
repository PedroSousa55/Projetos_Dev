import { formulario, valorForm } from "./module/form.js";
import {
  lerRegistros,
  salvaRegistro,
  removerRegistros,
} from "./module/storage.js";

import { renderizarTabela } from "./module/resultado.js";

const meuForm = formulario();

const section = document.getElementById("formulario");

section.appendChild(meuForm);

const lerRegis = lerRegistros();

renderizarTabela(lerRegis);

meuForm.addEventListener("submit", function (event) {
  //impede o comportamento padrão do formulário de recarregar a página
  event.preventDefault();
  const valForm = valorForm();
  if (
    !valForm.setor ||
    !valForm.sala ||
    !valForm.responsavel ||
    !valForm.turno ||
    !valForm.horaretirada ||
    !valForm.horaentrega
  ) {
    alert("Preencha todos os campos!");
    return;
  }

  const valoresForm = valorForm();

  const registro = lerRegistros();

  registro.push(valoresForm);

  salvaRegistro(registro);
  renderizarTabela(registro);
  meuForm.reset();
});

const sectionTable = document.getElementById("table");
sectionTable.addEventListener("click", function (event) {
  //vou indentifica o elemento q foi clicado
  const botaoClick = event.target.dataset.index;
  if (event.target.dataset.index !== undefined) {
    removerRegistros(botaoClick);
    renderizarTabela(lerRegistros());
  }
});
