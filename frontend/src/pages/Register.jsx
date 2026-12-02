import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext.jsx";
import { mensagemErro } from "../services/api.js";
import AuthShell from "./AuthShell.jsx";
import Field, { btnPrimario } from "../components/Field.jsx";
import Alert from "../components/Alert.jsx";

export default function Register() {
  const { cadastrar } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ nome: "", email: "", senha: "" });
  const [carregando, setCarregando] = useState(false);
  const [aviso, setAviso] = useState(null);

  const mudar = (campo) => (e) => setForm({ ...form, [campo]: e.target.value });

  async function enviar(e) {
    e.preventDefault();
    setAviso(null);
    setCarregando(true);
    try {
      await cadastrar(form.nome, form.email, form.senha);
      navigate("/login");
    } catch (err) {
      setAviso({ tipo: "erro", texto: mensagemErro(err) });
      setCarregando(false);
    }
  }

  return (
    <AuthShell titulo="Criar conta">
      <Alert aviso={aviso} />
      <form onSubmit={enviar} className="space-y-4">
        <Field id="nome" label="Nome" value={form.nome} onChange={mudar("nome")} required />
        <Field id="email" label="Email" type="email" value={form.email} onChange={mudar("email")} required />
        <Field id="senha" label="Senha (mínimo 6 caracteres)" type="password" minLength={6} value={form.senha} onChange={mudar("senha")} required />
        <button type="submit" disabled={carregando} className={`${btnPrimario} w-full`}>
          {carregando ? "Criando..." : "Criar conta"}
        </button>
      </form>
      <p className="mt-6 text-sm">
        Já tem conta?{" "}
        <Link to="/login" className="font-semibold text-brass-dark underline">
          Entrar
        </Link>
      </p>
    </AuthShell>
  );
}
