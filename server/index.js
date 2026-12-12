import "dotenv/config";
import express from "express";
import auth, { autenticar } from "./auth.js";
import dicas from "./routes/dicas.js";
import categorias from "./routes/categorias.js";

const app = express();
const port = process.env.PORT || 3000;

if (!process.env.JWT_SECRET) {
  console.error("Defina JWT_SECRET no arquivo .env");
  process.exit(1);
}

app.use(express.json());

app.get("/api/health", (_request, response) => {
  response.json({
    status: "ok",
    app: "Dicas da Brenda",
    hora: new Date().toISOString(),
  });
});

app.use("/api/auth", auth);

app.use("/api", autenticar);
app.use("/api/categorias", categorias);
app.use("/api/dicas", dicas);

app.listen(port, () => {
  console.log(`API Dicas da Brenda rodando na porta ${port}`);
});
