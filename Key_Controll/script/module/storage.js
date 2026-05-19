export function lerRegistros() {
  //busca oque ta salvo em registro
  //parse converte a string em array
  const chaves = JSON.parse(localStorage.getItem("registro")) || [];

  //se getItem retornar null, o || [] proteje de dar erro
  //retorna um array vazio

  return chaves;
}

export function salvaRegistro(array) {
  //e trasnforma o array em string com stringify
  //o setItem salva o dados recebido em array
  localStorage.setItem("registro", JSON.stringify(array));
}

//remove o item da lista o parametro index recebe o valor q vem do botao remover, apaga o index do array e depois reenvia atualizado
export function removerRegistros(index) {
  const registro = lerRegistros();

  //remove um item da posição index
  registro.splice(index, 1);
  salvaRegistro(registro);
}
