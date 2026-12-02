import * as service from "../services/authService.js";

export const registrar = async (req, res) => res.status(201).json(await service.registrar(req.body ?? {}));
export const login = async (req, res) => res.json(await service.login(req.body ?? {}));
