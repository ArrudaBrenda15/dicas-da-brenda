const app = document.querySelector("#app");

app.innerHTML = `
    <main class="pagina-inicial">
        <button
            class="botao-cartoes"
            type="button"
            aria-label="Acessar cartões de aniversário"
        >
            Acessar cartões de aniversário
        </button>
        <p class="status-api" aria-live="polite">Verificando API...</p>
    </main>
`;

const statusApi = document.querySelector(".status-api");

async function verificarApi() {
  try {
    const resposta = await fetch("/api/health");

    if (!resposta.ok) {
      throw new Error("API indisponível");
    }

    const dados = await resposta.json();
    statusApi.textContent = dados.status === "ok" ? "API funcionando" : "API indisponível";
  } catch {
    statusApi.textContent = "API indisponível";
  }
}

verificarApi();
