import bcrypt from "bcrypt";
import { prisma } from "../src/lib/prisma.js";

const senha = await bcrypt.hash("admin123", 10);
await prisma.user.upsert({
  where: { email: "admin@locadora.com" },
  update: {},
  create: { nome: "Administrador", email: "admin@locadora.com", senha, perfil: "ADMIN" },
});
console.log("Admin criado: admin@locadora.com / admin123");
await prisma.$disconnect();
