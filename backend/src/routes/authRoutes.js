import { Router } from "express";
import * as c from "../controllers/authController.js";

const r = Router();
r.post("/register", c.registrar);
r.post("/login", c.login);
export default r;
