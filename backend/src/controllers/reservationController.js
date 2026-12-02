import * as service from "../services/reservationService.js";
import { AppError } from "../utils/AppError.js";

export const criar = async (req, res) => res.status(201).json(await service.criar(req.user.id, req.body ?? {}));
export const listar = async (req, res) => res.json(await service.listar(req.user));
export const cancelar = async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) throw new AppError("ID inválido");
  res.json(await service.cancelar(req.user, id));
};
