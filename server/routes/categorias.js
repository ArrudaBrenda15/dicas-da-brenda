import { Router } from "express";
import db from "../db.js";

const router = Router();

router.get("/", async (_req, res) => {
  const [categorias] = await db.execute("SELECT id_categoria, nome FROM categoria ORDER BY nome");
  return res.json(categorias);
});

export default router;
