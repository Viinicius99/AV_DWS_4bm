import { Router } from "express";
import * as c from "../controllers/carController.js";
import { autenticar, apenasAdmin } from "../middlewares/auth.js";

const r = Router();
r.use(autenticar);
r.get("/", c.listar);
r.get("/:id", c.buscar);
r.post("/", apenasAdmin, c.criar);
r.put("/:id", apenasAdmin, c.atualizar);
r.delete("/:id", apenasAdmin, c.excluir);
export default r;
