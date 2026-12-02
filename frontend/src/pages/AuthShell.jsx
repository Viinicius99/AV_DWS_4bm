export default function AuthShell({ titulo, children }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <section className="flex flex-col justify-between bg-ink p-8 text-white sm:p-12">
        <span className="font-display text-2xl font-semibold tracking-wide">
          Aurea <span className="text-brass">Locadora</span>
        </span>
        <div className="my-16 lg:my-0">
          <h1 className="font-display text-5xl font-semibold leading-[1.05] sm:text-6xl">
            O carro certo
            <br />
            para cada ocasião.
          </h1>
          <p className="mt-6 max-w-sm text-white/70">
            Reserve esportivos e sedãs de alto padrão com datas garantidas: nunca dois clientes no mesmo carro.
          </p>
        </div>
        <p className="text-sm text-white/50">Locadora de carros de luxo</p>
      </section>
      <section className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-sm">
          <h2 className="mb-6 font-display text-4xl font-semibold text-ink">{titulo}</h2>
          {children}
        </div>
      </section>
    </div>
  );
}
