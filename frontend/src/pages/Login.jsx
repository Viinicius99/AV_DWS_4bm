import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext.jsx";
import { mensagemErro } from "../services/api.js";
import AuthShell from "./AuthShell.jsx";
import Field, { btnPrimario } from "../components/Field.jsx";
import Alert from "../components/Alert.jsx";

export default function Login() {
  const { entrar } = useAuth();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [aviso, setAviso] = useState(() => {
    const texto = sessionStorage.getItem("aviso_login");
    sessionStorage.removeItem("aviso_login");
    return texto ? { tipo: "erro", texto } : null;
  });

  async function enviar(e) {
    e.preventDefault();
    setAviso(null);
    setCarregando(true);
    try {
      await entrar(email, senha);
    } catch (err) {
      setAviso({ tipo: "erro", texto: mensagemErro(err) });
      setCarregando(false);
    }
  }

  return (
    <AuthShell titulo="Entrar">
      <Alert aviso={aviso} />
      <form onSubmit={enviar} className="space-y-4">
        <Field id="email" label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <Field id="senha" label="Senha" type="password" value={senha} onChange={(e) => setSenha(e.target.value)} required />
        <button type="submit" disabled={carregando} className={`${btnPrimario} w-full`}>
          {carregando ? "Entrando..." : "Entrar"}
        </button>
      </form>
      <p className="mt-6 text-sm">
        Ainda não tem conta?{" "}
        <Link to="/cadastro" className="font-semibold text-brass-dark underline">
          Criar conta
        </Link>
      </p>
    </AuthShell>
  );
}
