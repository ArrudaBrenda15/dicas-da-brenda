export function mensagem(elemento, texto, tipo = "erro") {
  elemento.textContent = texto;
  elemento.dataset.tipo = tipo;
  elemento.hidden = false;
}
