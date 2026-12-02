import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../services/api.js";

const AuthContext = createContext(null);

function lerUsuario() {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => (localStorage.getItem("token") ? lerUsuario() : null));

  function sair() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  }

  // Quando a API responde 401, encerra a sessão
  useEffect(() => {
    window.addEventListener("auth:expired", sair);
    return () => window.removeEventListener("auth:expired", sair);
  }, []);

  async function entrar(email, senha) {
    const { data } = await api.post("/auth/login", { email, senha });
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    setUser(data.user);
  }

  async function cadastrar(nome, email, senha) {
    await api.post("/auth/register", { nome, email, senha });
  }

  const value = { user, isAdmin: user?.perfil === "ADMIN", entrar, cadastrar, sair };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
