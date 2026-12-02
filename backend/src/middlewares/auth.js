import jwt from "jsonwebtoken";
import { AppError } from "../utils/AppError.js";

// Valida o JWT enviado no header "Authorization: Bearer <token>"
export function autenticar(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith("Bearer ")) {
    throw new AppError("Token não informado", 401);
  }
  try {
    const payload = jwt.verify(header.split(" ")[1], process.env.JWT_SECRET);
    req.user = { id: payload.id, perfil: payload.perfil };
    next();
  } catch {
    throw new AppError("Token inválido ou expirado", 401);
  }
}

// Restringe a rota ao perfil ADMIN
export function apenasAdmin(req, res, next) {
  if (req.user.perfil !== "ADMIN") {
    throw new AppError("Acesso negado: apenas administradores", 403);
  }
  next();
}
