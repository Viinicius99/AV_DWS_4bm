import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext.jsx";
import { api, mensagemErro } from "../services/api.js";
import Alert from "../components/Alert.jsx";
import Loading from "../components/Loading.jsx";
import Modal from "../components/Modal.jsx";
import { btnPerigo, btnSecundario } from "../components/Field.jsx";

const data = (iso) => new Date(iso).toLocaleDateString("pt-BR", { timeZone: "UTC" });

export default function Reservations() {
  const { isAdmin } = useAuth();
  const [reservas, setReservas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [aviso, setAviso] = useState(null);
  const [alvo, setAlvo] = useState(null);
  const [enviando, setEnviando] = useState(false);
  const [erroModal, setErroModal] = useState(null);

  async function carregar() {
    try {
      const res = await api.get("/reservations");
      setReservas(res.data);
    } catch (err) {
      setAviso({ tipo: "erro", texto: mensagemErro(err) });
    } finally {
      setCarregando(false);
    }
  }
  useEffect(() => {
    carregar();
  }, []);

  async function cancelar() {
    setEnviando(true);
    setErroModal(null);
    try {
      await api.delete(`/reservations/${alvo.id}`);
      setAlvo(null);
      setAviso({ tipo: "sucesso", texto: "Reserva cancelada." });
      await carregar();
    } catch (err) {
      setErroModal({ tipo: "erro", texto: mensagemErro(err) });
    } finally {
      setEnviando(false);
    }
  }

  return (
    <>
      <h1 className="font-display text-4xl font-semibold text-ink">{isAdmin ? "Todas as reservas" : "Minhas reservas"}</h1>
      <p className="mb-8 mt-1 text-graphite/70">
        {isAdmin ? "Acompanhe e cancele reservas de qualquer cliente." : "Acompanhe e cancele suas reservas."}
      </p>

      <Alert aviso={aviso} onClose={() => setAviso(null)} />

      {carregando ? (
        <Loading texto="Carregando reservas..." />
      ) : reservas.length === 0 ? (
        <div className="rounded-lg border border-dashed border-graphite/30 py-16 text-center">
          <p className="font-display text-2xl text-ink">Nenhuma reserva ainda</p>
          <p className="mt-1 text-sm text-graphite/70">Escolha um carro na aba Carros para fazer a primeira reserva.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-lg border border-graphite/15 bg-white">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-ink text-white">
              <tr>
                <th className="px-4 py-3 font-medium">Carro</th>
                {isAdmin && <th className="px-4 py-3 font-medium">Cliente</th>}
                <th className="px-4 py-3 font-medium">Retirada</th>
                <th className="px-4 py-3 font-medium">Devolução</th>
                <th className="px-4 py-3 font-medium">Situação</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {reservas.map((r) => (
                <tr key={r.id} className="border-t border-graphite/10">
                  <td className="px-4 py-3 font-medium text-ink">{r.car.marca} {r.car.modelo}</td>
                  {isAdmin && <td className="px-4 py-3">{r.user.nome}</td>}
                  <td className="px-4 py-3">{data(r.dataInicio)}</td>
                  <td className="px-4 py-3">{data(r.dataFim)}</td>
                  <td className="px-4 py-3">
                    <span className={r.status === "ATIVA" ? "font-semibold text-moss" : "text-graphite/50"}>
                      {r.status === "ATIVA" ? "Ativa" : "Cancelada"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    {r.status === "ATIVA" && (
                      <button onClick={() => { setErroModal(null); setAlvo(r); }} className={btnSecundario}>
                        Cancelar reserva
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {alvo && (
        <Modal titulo="Cancelar reserva" onClose={() => setAlvo(null)}>
          <Alert aviso={erroModal} />
          <p className="text-sm">
            Cancelar a reserva do <strong>{alvo.car.marca} {alvo.car.modelo}</strong> de {data(alvo.dataInicio)} a {data(alvo.dataFim)}?
          </p>
          <div className="mt-6 flex justify-end gap-2">
            <button onClick={() => setAlvo(null)} className={btnSecundario}>Manter reserva</button>
            <button onClick={cancelar} disabled={enviando} className={btnPerigo}>{enviando ? "Cancelando..." : "Cancelar reserva"}</button>
          </div>
        </Modal>
      )}
    </>
  );
}
