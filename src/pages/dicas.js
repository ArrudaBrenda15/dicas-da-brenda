import { criarDica, editarDica, excluirDica, listarCategorias, listarDicas } from "../api.js";
import { mensagem } from "../ui.js";

export async function telaDicas(raiz) {
  raiz.innerHTML = `
    <main class="painel">
      <section class="formulario-dica" aria-labelledby="titulo-dica">
        <h1 id="titulo-dica">Nova dica</h1>
        <form id="form-dica">
          <label>
            Título
            <input name="titulo" minlength="3" maxlength="120" required />
          </label>
          <label>
            Categoria
            <select name="categoria" required></select>
          </label>
          <label>
            Conteúdo
            <textarea name="conteudo" minlength="10" maxlength="1000" required></textarea>
          </label>
          <p id="msg-dica" class="mensagem" role="status" hidden></p>
          <button type="submit">Salvar dica</button>
        </form>
      </section>
      <section class="lista-dicas" aria-labelledby="titulo-lista">
        <h2 id="titulo-lista">Dicas cadastradas</h2>
        <div id="dicas-status" role="status">Carregando...</div>
      </section>
    </main>
  `;

  const form = raiz.querySelector("#form-dica");
  const select = form.querySelector("select");
  const status = raiz.querySelector("#dicas-status");
  let dicas = [];
  let idEmEdicao = null;

  function desenharDicas() {
    if (dicas.length === 0) {
      status.textContent = "Nenhuma dica cadastrada.";
      return;
    }

    status.replaceChildren();

    for (const dica of dicas) {
      const artigo = document.createElement("article");
      artigo.className = "cartao-dica";

      const titulo = document.createElement("h3");
      titulo.textContent = dica.titulo;
      const categoria = document.createElement("span");
      categoria.className = "categoria";
      categoria.textContent = dica.categoria;
      const conteudo = document.createElement("p");
      conteudo.textContent = dica.conteudo;

      const acoes = document.createElement("div");
      acoes.className = "acoes";
      const editar = document.createElement("button");
      editar.type = "button";
      editar.textContent = "Editar";
      editar.addEventListener("click", () => {
        idEmEdicao = dica.id_dica;
        form.titulo.value = dica.titulo;
        form.categoria.value = String(dica.id_categoria);
        form.conteudo.value = dica.conteudo;
        form.querySelector("button").textContent = "Atualizar dica";
        raiz.querySelector("#titulo-dica").textContent = "Editar dica";
        form.titulo.focus();
      });

      const remover = document.createElement("button");
      remover.type = "button";
      remover.className = "perigo";
      remover.textContent = "Excluir";
      remover.addEventListener("click", async () => {
        if (!window.confirm(`Excluir a dica "${dica.titulo}"?`)) return;
        try {
          await excluirDica(dica.id_dica);
          await carregar();
        } catch (erro) {
          mensagem(raiz.querySelector("#msg-dica"), erro.message);
        }
      });

      acoes.append(editar, remover);
      artigo.append(titulo, categoria, conteudo, acoes);
      status.append(artigo);
    }
  }

  async function carregar() {
    status.textContent = "Carregando...";
    try {
      const [categorias, lista] = await Promise.all([listarCategorias(), listarDicas()]);
      select.replaceChildren();
      for (const categoria of categorias) {
        const opcao = document.createElement("option");
        opcao.value = String(categoria.id_categoria);
        opcao.textContent = categoria.nome;
        select.append(opcao);
      }
      dicas = lista;
      desenharDicas();
    } catch (erro) {
      status.textContent = "";
      mensagem(raiz.querySelector("#msg-dica"), erro.message);
    }
  }

  form.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    const dados = {
      titulo: form.titulo.value,
      conteudo: form.conteudo.value,
      id_categoria: Number(form.categoria.value),
    };

    const botao = form.querySelector("button");
    botao.disabled = true;
    try {
      if (idEmEdicao) {
        await editarDica(idEmEdicao, dados);
      } else {
        await criarDica(dados);
      }
      form.reset();
      idEmEdicao = null;
      botao.textContent = "Salvar dica";
      raiz.querySelector("#titulo-dica").textContent = "Nova dica";
      mensagem(raiz.querySelector("#msg-dica"), "Dica salva com sucesso.", "info");
      await carregar();
    } catch (erro) {
      mensagem(raiz.querySelector("#msg-dica"), erro.message);
    } finally {
      botao.disabled = false;
    }
  });

  await carregar();
}
