import "./style.css";
import { lerToken, sair } from "./api.js";
import { conteudosIlustrativos } from "./conteudos-ilustrativos.js";
import { telaLogin } from "./pages/login.js";

const app = document.querySelector("#app");

function voltarParaLogin() {
  sair();
  telaLogin(app, mostrarSite);
}

function normalizarTexto(texto) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

function buscarConteudo(termo) {
  const busca = normalizarTexto(termo.trim());
  if (!busca) return;

  const correspondencia = Object.entries(conteudosIlustrativos).find(([, conteudo]) => {
    const texto = normalizarTexto(
      `${conteudo.titulo} ${conteudo.resumo} ${conteudo.pontos.join(" ")}`,
    );
    return texto.includes(busca);
  });

  if (correspondencia) {
    mostrarConteudo(correspondencia[0]);
    return;
  }

  mostrarConteudo("busca-sem-resultado", termo.trim());
}

function mostrarConteudo(id, termo = "") {
  const conteudo =
    id === "busca-sem-resultado"
      ? {
          titulo: "Nenhuma dica encontrada",
          resumo: `Não encontramos conteúdo para “${termo}”. Tente buscar por cartões, artesanato, culinária, decoração ou estudos.`,
          pontos: [],
          fontes: [],
        }
      : conteudosIlustrativos[id];
  if (!conteudo) return;

  const pagina = document.createElement("main");
  pagina.className = "pagina-exemplo";
  pagina.innerHTML = `
    <button
      type="button"
      class="botao-voltar"
      aria-label="Fechar conteúdo e voltar à página inicial"
      title="Fechar conteúdo"
    >
      Fechar ×
    </button>
    <button type="button" class="botao-sair">Sair</button>
    <article class="painel-conteudo">
      <p class="rotulo-ilustrativo">Prévia ilustrativa</p>
      <h1></h1>
      <p class="resumo-conteudo"></p>
      <ul class="lista-conteudo"></ul>
      <p class="aviso-autoria">
        Texto de demonstração, resumido em linguagem própria com base em referências abertas.
        O conteúdo autoral da Brenda será incluído posteriormente.
      </p>
      <section class="referencias" aria-label="Referências para leitura complementar" hidden>
        <h2>Referências para leitura complementar</h2>
        <ul></ul>
      </section>
    </article>
  `;

  pagina.querySelector("h1").textContent = conteudo.titulo;
  pagina.querySelector(".resumo-conteudo").textContent = conteudo.resumo;

  const lista = pagina.querySelector(".lista-conteudo");
  for (const ponto of conteudo.pontos) {
    const item = document.createElement("li");
    item.textContent = ponto;
    lista.append(item);
  }

  if (conteudo.fontes.length > 0) {
    const referencias = pagina.querySelector(".referencias");
    const listaFontes = referencias.querySelector("ul");

    for (const fonte of conteudo.fontes) {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = fonte.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = fonte.titulo;
      item.append(link);
      listaFontes.append(item);
    }

    referencias.hidden = false;
  }

  app.replaceChildren(pagina);
  pagina.querySelector(".botao-voltar").addEventListener("click", mostrarSite);
  pagina.querySelector(".botao-sair").addEventListener("click", voltarParaLogin);
}

function mostrarSite() {
  app.innerHTML = `
    <main class="pagina-inicial">
      <button type="button" class="botao-sair">Sair</button>

      <nav class="navegacao-imagem" aria-label="Navegação principal">
        <button type="button" class="area-botao nav-inicio" data-topico="inicio">Início</button>
        <button type="button" class="area-botao nav-tutoriais" data-topico="tutoriais">Tutoriais</button>
        <button type="button" class="area-botao nav-exemplos" data-topico="exemplos">Exemplos</button>
        <button type="button" class="area-botao nav-downloads" data-topico="downloads">Downloads</button>
        <button type="button" class="area-botao nav-sobre" data-topico="sobre">Sobre</button>
      </nav>

      <form class="busca-imagem" role="search">
        <label class="sr-only" for="busca-dicas">Buscar dicas</label>
        <input id="busca-dicas" type="search" placeholder="Buscar dicas..." />
      </form>

      <button type="button" class="area-botao botao-comecar" data-topico="comecar">Comece agora</button>

      <section class="categorias-imagem" aria-label="Categorias">
        <button type="button" class="area-botao categoria-cartoes" data-topico="cartoes">Cartões</button>
        <button type="button" class="area-botao categoria-artesanato" data-topico="artesanato">Artesanato</button>
        <button type="button" class="area-botao categoria-culinaria" data-topico="culinaria">Culinária</button>
        <button type="button" class="area-botao categoria-decoracao" data-topico="decoracao">Decoração</button>
        <button type="button" class="area-botao categoria-estudos" data-topico="estudos">Estudos</button>
        <button type="button" class="area-botao categoria-dicas" data-topico="dicas">Dicas Extras</button>
      </section>

      <section class="destaques-imagem" aria-label="Destaques">
        <button type="button" class="area-botao destaque-aniversario" data-topico="aniversario">Cartão de Aniversário Personalizado - Ler mais</button>
        <button type="button" class="area-botao destaque-flores" data-topico="flores">Flores de Papel Passo a Passo - Ler mais</button>
        <button type="button" class="area-botao destaque-receitas" data-topico="receitas">Receitas Simples e Deliciosas - Ler mais</button>
      </section>

      <form class="newsletter-imagem">
        <label class="sr-only" for="email-newsletter">Seu e-mail</label>
        <input id="email-newsletter" type="email" required placeholder="Seu e-mail aqui" />
        <button type="submit" class="area-botao botao-assinar">Assinar</button>
      </form>

      <p class="status-api" aria-live="polite">Verificando API...</p>
    </main>
  `;

  app.querySelector(".botao-sair").addEventListener("click", voltarParaLogin);
  app.querySelectorAll("[data-topico]").forEach((botao) => {
    botao.addEventListener("click", () => {
      const topico = botao.dataset.topico;
      if (topico === "inicio") {
        mostrarSite();
      } else {
        mostrarConteudo(topico);
      }
    });
  });

  app.querySelector(".busca-imagem").addEventListener("submit", (evento) => {
    evento.preventDefault();
    buscarConteudo(app.querySelector("#busca-dicas").value);
  });

  app.querySelector(".newsletter-imagem").addEventListener("submit", (evento) => {
    evento.preventDefault();
    mostrarConteudo("newsletter");
  });

  const statusApi = app.querySelector(".status-api");

  async function verificarApi() {
    try {
      const resposta = await fetch("/api/health");
      if (!resposta.ok) throw new Error("API indisponível");

      const dados = await resposta.json();
      statusApi.textContent = dados.status === "ok" ? "API funcionando" : "API indisponível";
    } catch {
      statusApi.textContent = "API indisponível";
    }
  }

  verificarApi();
}

function iniciar() {
  if (lerToken()) {
    mostrarSite();
  } else {
    telaLogin(app, mostrarSite);
  }
}

iniciar();
