import * as service from "../services/carService.js";
import { AppError } from "../utils/AppError.js";

const idDe = (req) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) throw new AppError("ID inválido");
  return id;
};

export const listar = async (req, res) => res.json(await service.listar());
export const buscar = async (req, res) => res.json(await service.buscar(idDe(req)));
export const criar = async (req, res) => res.status(201).json(await service.criar(req.body ?? {}));
export const atualizar = async (req, res) => res.json(await service.atualizar(idDe(req), req.body ?? {}));
export const excluir = async (req, res) => {
  await service.excluir(idDe(req));
  res.status(204).send();
};
