import { prisma } from "../lib/prisma.js";
import { AppError } from "../utils/AppError.js";

function validar(d, parcial = false) {
  if (!parcial) {
    for (const c of ["marca", "modelo", "placa", "ano", "valorDiaria"]) {
      if (d[c] === undefined || d[c] === null || d[c] === "") throw new AppError(`Campo obrigatório: ${c}`);
    }
  }
  if (d.ano !== undefined && (!Number.isInteger(d.ano) || d.ano < 1990 || d.ano > new Date().getFullYear() + 1))
    throw new AppError("Ano inválido");
  if (d.valorDiaria !== undefined && (typeof d.valorDiaria !== "number" || d.valorDiaria <= 0))
    throw new AppError("Valor da diária deve ser um número maior que zero");
}

const campos = (d) => ({
  marca: d.marca,
  modelo: d.modelo,
  placa: d.placa?.toUpperCase(),
  ano: d.ano,
  valorDiaria: d.valorDiaria,
});

export const listar = () => prisma.car.findMany({ orderBy: { id: "asc" } });

export async function buscar(id) {
  const car = await prisma.car.findUnique({ where: { id } });
  if (!car) throw new AppError("Carro não encontrado", 404);
  return car;
}

export async function criar(dados) {
  validar(dados);
  return prisma.car.create({ data: campos(dados) });
}

export async function atualizar(id, dados) {
  await buscar(id);
  validar(dados, true);
  return prisma.car.update({ where: { id }, data: campos(dados) });
}

export async function excluir(id) {
  await buscar(id);
  const total = await prisma.reservation.count({ where: { carId: id } });
  if (total > 0) throw new AppError("Não é possível excluir: o carro possui reservas", 409);
  await prisma.car.delete({ where: { id } });
}
