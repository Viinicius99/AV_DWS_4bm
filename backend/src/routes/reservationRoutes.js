import { Router } from "express";
import * as c from "../controllers/reservationController.js";
import { autenticar } from "../middlewares/auth.js";

const r = Router();
r.use(autenticar);
r.get("/", c.listar);
r.post("/", c.criar);
r.delete("/:id", c.cancelar);
export default r;
