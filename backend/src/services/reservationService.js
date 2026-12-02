import { prisma } from "../lib/prisma.js";
import { AppError } from "../utils/AppError.js";

export async function criar(userId, { carId, dataInicio, dataFim }) {
  if (!carId || !dataInicio || !dataFim) throw new AppError("carId, dataInicio e dataFim são obrigatórios");

  const inicio = new Date(dataInicio);
  const fim = new Date(dataFim);
  if (isNaN(inicio) || isNaN(fim)) throw new AppError("Datas inválidas (use AAAA-MM-DD)");
  if (fim <= inicio) throw new AppError("A data final deve ser posterior à data inicial");

  const hoje = new Date();
  hoje.setUTCHours(0, 0, 0, 0);
  if (inicio < hoje) throw new AppError("A data inicial não pode estar no passado");

  const car = await prisma.car.findUnique({ where: { id: Number(carId) } });
  if (!car) throw new AppError("Carro não encontrado", 404);

  // REGRA DE NEGÓCIO: impedir reservas com períodos sobrepostos para o mesmo carro.
  // Dois períodos se sobrepõem quando: inicioNovo < fimExistente E fimNovo > inicioExistente.
  const conflito = await prisma.reservation.findFirst({
    where: {
      carId: car.id,
      status: "ATIVA",
      dataInicio: { lt: fim },
      dataFim: { gt: inicio },
    },
  });
  if (conflito) throw new AppError("Este carro já está reservado em parte do período solicitado", 409);

  return prisma.reservation.create({
    data: { carId: car.id, userId, dataInicio: inicio, dataFim: fim },
    include: { car: true },
  });
}

export function listar(user) {
  // AUTORIZAÇÃO: admin vê todas; cliente vê apenas as suas
  const where = user.perfil === "ADMIN" ? {} : { userId: user.id };
  return prisma.reservation.findMany({
    where,
    include: { car: true, user: { select: { id: true, nome: true, email: true } } },
    orderBy: { dataInicio: "desc" },
  });
}

export async function cancelar(user, id) {
  const reserva = await prisma.reservation.findUnique({ where: { id } });
  if (!reserva) throw new AppError("Reserva não encontrada", 404);

  // AUTORIZAÇÃO: apenas o dono da reserva ou um admin
  if (user.perfil !== "ADMIN" && reserva.userId !== user.id)
    throw new AppError("Você não pode alterar a reserva de outro usuário", 403);

  if (reserva.status === "CANCELADA") throw new AppError("Reserva já está cancelada", 409);

  return prisma.reservation.update({ where: { id }, data: { status: "CANCELADA" } });
}
