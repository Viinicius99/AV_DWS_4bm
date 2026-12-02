export default function Field({ label, id, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-graphite">
        {label}
      </label>
      <input
        id={id}
        {...props}
        className="w-full rounded-md border border-graphite/25 bg-white px-3 py-2 text-sm focus:border-brass focus:outline-none"
      />
    </div>
  );
}

export const btnPrimario =
  "rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-ink-soft disabled:opacity-60";
export const btnSecundario =
  "rounded-md border border-graphite/25 px-4 py-2 text-sm font-semibold text-graphite hover:bg-graphite/5";
export const btnPerigo =
  "rounded-md bg-wine px-4 py-2 text-sm font-semibold text-white hover:opacity-90 disabled:opacity-60";
