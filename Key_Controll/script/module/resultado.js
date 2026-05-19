export function renderizarTabela(registros) {
  const sectionTable = document.getElementById("table");
  sectionTable.innerHTML = "";

  if (!registros.length) {
    sectionTable.innerHTML = "Nenhum registro encontrado.";
    return;
  }
  const table = document.createElement("table");
  table.border = 1;

  table.innerHTML = "";

  const thead = document.createElement("thead");

  const trHead = document.createElement("tr");

  const thSetor = document.createElement("th");
  thSetor.innerText = "SETOR";
  const thSala = document.createElement("th");
  thSala.innerHTML = "SALA";
  const thRespon = document.createElement("th");
  thRespon.innerText = "RESPONSAVEL";
  const thTurno = document.createElement("th");
  thTurno.innerHTML = "TURNO";

  const thRetirada = document.createElement("th");
  thRetirada.innerText = "RETIRADA";
  const thEntrega = document.createElement("th");
  thEntrega.innerHTML = "ENTREGA";

  const thAcao = document.createElement("th");
  thAcao.innerHTML = "AÇÃO";

  sectionTable.appendChild(table);
  table.appendChild(thead);
  thead.appendChild(trHead);
  trHead.append(
    thSetor,
    thSala,
    thRespon,
    thTurno,
    thRetirada,
    thEntrega,
    thAcao,
  );

  const tbody = document.createElement("tbody");

  registros.forEach(function (registro, index) {
    const trbody = document.createElement("tr");
    const tdSetor = document.createElement("td");
    tdSetor.innerText = registro.setor;
    const tdSala = document.createElement("td");
    tdSala.innerText = registro.sala;
    const tdRespon = document.createElement("td");
    tdRespon.innerText = registro.responsavel;
    const tdTurno = document.createElement("td");
    tdTurno.innerText = registro.turno;
    const tdRetirada = document.createElement("td");
    tdRetirada.innerText = registro.horaretirada;
    const tdEntrega = document.createElement("td");
    tdEntrega.innerText = registro.horaentrega;
    const tdacao = document.createElement("td");

    const btnRemover = document.createElement("button");
    btnRemover.innerText = "Remover";
    btnRemover.dataset.index = index;

    tdacao.appendChild(btnRemover);

    trbody.append(
      tdSetor,
      tdSala,
      tdRespon,
      tdTurno,
      tdRetirada,
      tdEntrega,
      tdacao,
    );
    tbody.appendChild(trbody);
  });
  table.appendChild(tbody);
}
