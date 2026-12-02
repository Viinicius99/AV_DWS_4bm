import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
});

// Envia o JWT em todas as requisições
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// 401 fora do login = sessão inválida ou expirada
api.interceptors.response.use(
  (res) => res,
  (error) => {
    const url = error.config?.url || "";
    const ehAuth = url.startsWith("/auth/");
    if (error.response?.status === 401 && !ehAuth) {
      sessionStorage.setItem("aviso_login", "Sua sessão expirou. Entre novamente.");
      window.dispatchEvent(new Event("auth:expired"));
    }
    return Promise.reject(error);
  }
);

// Converte qualquer erro em uma mensagem legível
export function mensagemErro(error) {
  if (!error.response) return "Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente.";
  if (error.response.status === 403) return error.response.data?.erro || "Você não tem permissão para esta ação.";
  return error.response.data?.erro || "Ocorreu um erro inesperado.";
}
