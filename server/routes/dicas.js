import { Router } from "express";
import db from "../db.js";
import { validarTexto } from "../validacao.js";

const router = Router();

router.get("/", async (_req, res) => {
  const [dicas] = await db.execute(`
    SELECT d.id_dica, d.titulo, d.conteudo, d.criada_em,
           c.id_categoria, c.nome AS categoria
    FROM dica d
    JOIN categoria c ON c.id_categoria = d.id_categoria
    ORDER BY d.criada_em DESC
  `);
  return res.json(dicas);
});

router.post("/", async (req, res) => {
  const erroTitulo = validarTexto(req.body.titulo, "Título", 3, 120);
  const erroConteudo = validarTexto(req.body.conteudo, "Conteúdo", 10, 1000);

  if (erroTitulo) return res.status(400).json({ erro: erroTitulo });
  if (erroConteudo) return res.status(400).json({ erro: erroConteudo });

  const idCategoria = Number(req.body.id_categoria);
  if (!Number.isInteger(idCategoria) || idCategoria <= 0) {
    return res.status(400).json({ erro: "Categoria inválida" });
  }

  const [categoria] = await db.execute(
    "SELECT id_categoria FROM categoria WHERE id_categoria = ?",
    [idCategoria],
  );
  if (categoria.length === 0) {
    return res.status(404).json({ erro: "Categoria não encontrada" });
  }

  const [resultado] = await db.execute(
    "INSERT INTO dica (titulo, conteudo, id_categoria) VALUES (?, ?, ?)",
    [req.body.titulo.trim(), req.body.conteudo.trim(), idCategoria],
  );

  return res.status(201).json({ id: resultado.insertId });
});

router.put("/:id", async (req, res) => {
  const erroTitulo = validarTexto(req.body.titulo, "Título", 3, 120);
  const erroConteudo = validarTexto(req.body.conteudo, "Conteúdo", 10, 1000);
  const idCategoria = Number(req.body.id_categoria);

  if (erroTitulo) return res.status(400).json({ erro: erroTitulo });
  if (erroConteudo) return res.status(400).json({ erro: erroConteudo });
  if (!Number.isInteger(idCategoria) || idCategoria <= 0) {
    return res.status(400).json({ erro: "Categoria inválida" });
  }

  const [resultado] = await db.execute(
    "UPDATE dica SET titulo = ?, conteudo = ?, id_categoria = ? WHERE id_dica = ?",
    [req.body.titulo.trim(), req.body.conteudo.trim(), idCategoria, req.params.id],
  );

  if (resultado.affectedRows === 0) {
    return res.status(404).json({ erro: "Dica não encontrada" });
  }

  return res.status(204).send();
});

router.delete("/:id", async (req, res) => {
  const [resultado] = await db.execute("DELETE FROM dica WHERE id_dica = ?", [req.params.id]);

  if (resultado.affectedRows === 0) {
    return res.status(404).json({ erro: "Dica não encontrada" });
  }

  return res.status(204).send();
});

export default router;
