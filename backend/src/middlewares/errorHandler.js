export function errorHandler(err, req, res, next) {
  if (err.status) return res.status(err.status).json({ erro: err.message });
  if (err.type === "entity.parse.failed") return res.status(400).json({ erro: "JSON inválido" });
  if (err.code === "P2002") return res.status(409).json({ erro: "Registro duplicado: o valor já existe" });
  console.error(err);
  res.status(500).json({ erro: "Erro interno do servidor" });
}
