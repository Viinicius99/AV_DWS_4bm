export default function Loading({ texto = "Carregando..." }) {
  return (
    <div className="flex items-center justify-center gap-3 py-16 text-graphite/70" role="status">
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-brass border-t-transparent" />
      {texto}
    </div>
  );
}
