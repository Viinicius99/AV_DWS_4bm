import { NavLink } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext.jsx";

const link = ({ isActive }) =>
  `border-b-2 pb-1 text-sm font-medium transition-colors ${
    isActive ? "border-brass text-white" : "border-transparent text-white/70 hover:text-white"
  }`;

export default function Navbar() {
  const { user, isAdmin, sair } = useAuth();
  return (
    <header className="bg-ink text-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-4 py-4 sm:px-6">
        <span className="font-display text-2xl font-semibold tracking-wide">
          Aurea <span className="text-brass">Locadora</span>
        </span>
        <nav className="flex items-center gap-6" aria-label="Principal">
          <NavLink to="/carros" className={link}>Carros</NavLink>
          <NavLink to="/reservas" className={link}>{isAdmin ? "Todas as reservas" : "Minhas reservas"}</NavLink>
        </nav>
        <div className="flex items-center gap-4 text-sm">
          <span className="text-white/70">
            {user.nome}
            {isAdmin && <span className="ml-2 rounded-sm bg-brass px-1.5 py-0.5 text-xs font-semibold text-ink">Admin</span>}
          </span>
          <button onClick={sair} className="rounded-md border border-white/30 px-3 py-1.5 font-medium hover:bg-white/10">
            Sair
          </button>
        </div>
      </div>
    </header>
  );
}
