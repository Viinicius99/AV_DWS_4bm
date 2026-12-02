export default function Alert({ aviso, onClose }) {
  if (!aviso) return null;
  const ok = aviso.tipo === "sucesso";
  return (
    <div
      role={ok ? "status" : "alert"}
      className={`mb-6 flex items-start justify-between gap-4 rounded-md border-l-4 px-4 py-3 text-sm ${
        ok ? "border-moss bg-moss/10 text-moss" : "border-wine bg-wine/10 text-wine"
      }`}
    >
      <span>{aviso.texto}</span>
      {onClose && (
        <button onClick={onClose} aria-label="Fechar aviso" className="font-semibold">
          ✕
        </button>
      )}
    </div>
  );
}
