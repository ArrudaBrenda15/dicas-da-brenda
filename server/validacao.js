export function validarTexto(valor, nome, minimo = 2, maximo = 120) {
  if (typeof valor !== "string") {
    return `${nome} é obrigatório`;
  }

  const texto = valor.trim();
  if (texto.length < minimo || texto.length > maximo) {
    return `${nome} deve ter entre ${minimo} e ${maximo} caracteres`;
  }

  return null;
}

export function validarLogin(dados) {
  const email = typeof dados.email === "string" ? dados.email.trim() : "";
  const senha = typeof dados.senha === "string" ? dados.senha : "";

  if (!email || !senha) {
    return "Informe e-mail e senha";
  }

  return null;
}
