import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { prisma } from "../lib/prisma.js";
import { AppError } from "../utils/AppError.js";

const emailValido = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
const publico = (u) => ({ id: u.id, nome: u.nome, email: u.email, perfil: u.perfil });

export async function registrar({ nome, email, senha }) {
  if (!nome || !email || !senha) throw new AppError("Nome, email e senha são obrigatórios");
  if (!emailValido(email)) throw new AppError("Email inválido");
  if (senha.length < 6) throw new AppError("A senha deve ter no mínimo 6 caracteres");

  const existe = await prisma.user.findUnique({ where: { email } });
  if (existe) throw new AppError("Email já cadastrado", 409);

  const hash = await bcrypt.hash(senha, 10); // senha nunca é salva em texto puro
  const user = await prisma.user.create({ data: { nome, email, senha: hash } });
  return publico(user);
}

export async function login({ email, senha }) {
  if (!email || !senha) throw new AppError("Email e senha são obrigatórios");
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user || !(await bcrypt.compare(senha, user.senha))) {
    throw new AppError("Email ou senha incorretos", 401);
  }
  const token = jwt.sign({ id: user.id, perfil: user.perfil }, process.env.JWT_SECRET, { expiresIn: "1d" });
  return { token, user: publico(user) };
}
