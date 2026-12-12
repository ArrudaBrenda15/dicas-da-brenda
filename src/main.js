import "./style.css";
import { lerToken, sair } from "./api.js";
import { telaLogin } from "./pages/login.js";

const app = document.querySelector("#app");

function mostrarPaginaExemplo() {
  app.innerHTML = `
    <main class="pagina-exemplo">
      <button type="button" class="botao-voltar">Voltar</button>
      <button type="button" class="botao-sair">Sair</button>
      <section class="conteudo-exemplo" aria-label="Conteúdos ilustrativos">
        <button type="button" class="cartao-exemplo">
          <span>Ideias de decoração</span>
          <small>Conteúdo ilustrativo</small>
        </button>
        <button type="button" class="cartao-exemplo">
          <span>Cartões personalizados</span>
          <small>Conteúdo ilustrativo</small>
        </button>
        <button type="button" class="cartao-exemplo">
          <span>Mensagens especiais</span>
          <small>Conteúdo ilustrativo</small>
        </button>
      </section>
    </main>
  `;

  app.querySelector(".botao-voltar").addEventListener("click", mostrarSite);
  app.querySelector(".botao-sair").addEventListener("click", () => {
    sair();
    telaLogin(app, mostrarSite);
  });
}

function mostrarSite() {
  app.innerHTML = `
    <main class="pagina-inicial">
      <button type="button" class="botao-sair">Sair</button>

      <nav class="navegacao-imagem" aria-label="Navegação principal">
        <button type="button" class="area-botao nav-inicio">Início</button>
        <button type="button" class="area-botao nav-tutoriais">Tutoriais</button>
        <button type="button" class="area-botao nav-exemplos">Exemplos</button>
        <button type="button" class="area-botao nav-downloads">Downloads</button>
        <button type="button" class="area-botao nav-sobre">Sobre</button>
      </nav>

      <form class="busca-imagem" role="search">
        <label class="sr-only" for="busca-dicas">Buscar dicas</label>
        <input id="busca-dicas" type="search" placeholder="Buscar dicas..." />
      </form>

      <button type="button" class="area-botao botao-comecar">Comece agora</button>

      <section class="categorias-imagem" aria-label="Categorias">
        <button type="button" class="area-botao categoria-cartoes">Cartões</button>
        <button type="button" class="area-botao categoria-artesanato">Artesanato</button>
        <button type="button" class="area-botao categoria-culinaria">Culinária</button>
        <button type="button" class="area-botao categoria-decoracao">Decoração</button>
        <button type="button" class="area-botao categoria-estudos">Estudos</button>
        <button type="button" class="area-botao categoria-dicas">Dicas Extras</button>
      </section>

      <section class="destaques-imagem" aria-label="Destaques">
        <button type="button" class="area-botao destaque-aniversario">Cartão de Aniversário Personalizado - Ler mais</button>
        <button type="button" class="area-botao destaque-flores">Flores de Papel Passo a Passo - Ler mais</button>
        <button type="button" class="area-botao destaque-receitas">Receitas Simples e Deliciosas - Ler mais</button>
      </section>

      <form class="newsletter-imagem">
        <label class="sr-only" for="email-newsletter">Seu e-mail</label>
        <input id="email-newsletter" type="email" required placeholder="Seu e-mail aqui" />
        <button type="submit" class="area-botao botao-assinar">Assinar</button>
      </form>

      <p class="status-api" aria-live="polite">Verificando API...</p>
    </main>
  `;

  const statusApi = app.querySelector(".status-api");
  const botaoSair = app.querySelector(".botao-sair");

  botaoSair.addEventListener("click", () => {
    sair();
    telaLogin(app, mostrarSite);
  });

  app.querySelector(".botao-comecar").addEventListener("click", mostrarPaginaExemplo);
  app.querySelectorAll(".categorias-imagem button").forEach((botao) => {
    botao.addEventListener("click", mostrarPaginaExemplo);
  });
  app.querySelectorAll(".destaques-imagem button").forEach((botao) => {
    botao.addEventListener("click", mostrarPaginaExemplo);
  });
  app.querySelector(".nav-exemplos").addEventListener("click", mostrarPaginaExemplo);

  app.querySelector(".busca-imagem").addEventListener("submit", (evento) => {
    evento.preventDefault();
  });
  app.querySelector(".newsletter-imagem").addEventListener("submit", (evento) => {
    evento.preventDefault();
  });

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
