import "dotenv/config";
import express from "express";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get("/api/health", (_request, response) => {
  response.json({
    status: "ok",
    app: "Dicas da Brenda",
    hora: new Date().toISOString(),
  });
});

app.listen(port, () => {
  console.log(`API Dicas da Brenda rodando na porta ${port}`);
});
