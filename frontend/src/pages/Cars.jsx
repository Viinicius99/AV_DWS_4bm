import { useEffect, useState } from "react";
import { useAuth } from "../contexts/AuthContext.jsx";
import { api, mensagemErro } from "../services/api.js";
import Alert from "../components/Alert.jsx";
import Loading from "../components/Loading.jsx";
import Modal from "../components/Modal.jsx";
import Field, { btnPrimario, btnSecundario, btnPerigo } from "../components/Field.jsx";

const moeda = (v) => Number(v).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const hoje = () => new Date().toISOString().slice(0, 10);
const vazio = { marca: "", modelo: "", placa: "", ano: "", valorDiaria: "" };

export default function Cars() {
  const { isAdmin } = useAuth();
  const [carros, setCarros] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [aviso, setAviso] = useState(null);
  const [modal, setModal] = useState(null); // { tipo: "form" | "excluir" | "reservar", car }
  const [form, setForm] = useState(vazio);
  const [datas, setDatas] = useState({ dataInicio: "", dataFim: "" });
  const [enviando, setEnviando] = useState(false);
  const [erroModal, setErroModal] = useState(null);

  async function carregar() {
    try {
      const { data } = await api.get("/cars");
      setCarros(data);
    } catch (err) {
      setAviso({ tipo: "erro", texto: mensagemErro(err) });
    } finally {
      setCarregando(false);
    }
  }
  useEffect(() => {
    carregar();
  }, []);

  function abrir(tipo, car = null) {
    setErroModal(null);
    if (tipo === "form") setForm(car ? { ...car, valorDiaria: String(car.valorDiaria) } : vazio);
    if (tipo === "reservar") setDatas({ dataInicio: "", dataFim: "" });
    setModal({ tipo, car });
  }

  async function executar(acao, sucesso) {
    setEnviando(true);
    setErroModal(null);
    try {
      await acao();
      setModal(null);
      setAviso({ tipo: "sucesso", texto: sucesso });
      await carregar();
    } catch (err) {
      setErroModal({ tipo: "erro", texto: mensagemErro(err) });
    } finally {
      setEnviando(false);
    }
  }

  function salvar(e) {
    e.preventDefault();
    const corpo = {
      marca: form.marca,
      modelo: form.modelo,
      placa: form.placa,
      ano: Number(form.ano),
      valorDiaria: Number(form.valorDiaria),
    };
    const editando = modal.car;
    executar(
      () => (editando ? api.put(`/cars/${editando.id}`, corpo) : api.post("/cars", corpo)),
      editando ? "Carro atualizado." : "Carro cadastrado."
    );
  }

  const excluir = () => executar(() => api.delete(`/cars/${modal.car.id}`), "Carro excluído.");

  function reservar(e) {
    e.preventDefault();
    executar(
      () => api.post("/reservations", { carId: modal.car.id, ...datas }),
      "Reserva confirmada. Veja em Minhas reservas."
    );
  }

  const mudar = (c) => (e) => setForm({ ...form, [c]: e.target.value });

  return (
    <>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-semibold text-ink">Nossa frota</h1>
          <p className="mt-1 text-graphite/70">
            {isAdmin ? "Cadastre e mantenha os carros disponíveis para reserva." : "Escolha um carro e informe o período."}
          </p>
        </div>
        {isAdmin && (
          <button onClick={() => abrir("form")} className={btnPrimario}>
            Novo carro
          </button>
        )}
      </div>

      <Alert aviso={aviso} onClose={() => setAviso(null)} />

      {carregando ? (
        <Loading texto="Carregando frota..." />
      ) : carros.length === 0 ? (
        <div className="rounded-lg border border-dashed border-graphite/30 py-16 text-center">
          <p className="font-display text-2xl text-ink">Nenhum carro cadastrado</p>
          <p className="mt-1 text-sm text-graphite/70">
            {isAdmin ? "Use “Novo carro” para cadastrar o primeiro." : "A frota ainda está sendo montada. Volte em breve."}
          </p>
        </div>
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {carros.map((car) => (
            <li key={car.id} className="flex flex-col rounded-lg border border-graphite/15 bg-white p-6">
              <p className="text-sm font-medium text-brass-dark">{car.marca}</p>
              <h2 className="font-display text-3xl font-semibold leading-tight text-ink">{car.modelo}</h2>
              <p className="mt-2 text-sm text-graphite/70">
                Ano {car.ano} · Placa {car.placa}
              </p>
              <p className="mt-6 text-2xl font-semibold text-ink">
                {moeda(car.valorDiaria)} <span className="text-sm font-normal text-graphite/60">por dia</span>
              </p>
              <div className="mt-6 flex flex-wrap gap-2 border-t border-graphite/10 pt-4">
                <button onClick={() => abrir("reservar", car)} className={btnPrimario}>
                  Reservar
                </button>
                {isAdmin && (
                  <>
                    <button onClick={() => abrir("form", car)} className={btnSecundario}>
                      Editar
                    </button>
                    <button onClick={() => abrir("excluir", car)} className={btnSecundario}>
                      Excluir
                    </button>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      {modal?.tipo === "form" && (
        <Modal titulo={modal.car ? "Editar carro" : "Novo carro"} onClose={() => setModal(null)}>
          <Alert aviso={erroModal} />
          <form onSubmit={salvar} className="space-y-3">
            <Field id="marca" label="Marca" value={form.marca} onChange={mudar("marca")} required />
            <Field id="modelo" label="Modelo" value={form.modelo} onChange={mudar("modelo")} required />
            <Field id="placa" label="Placa" value={form.placa} onChange={mudar("placa")} required />
            <div className="grid grid-cols-2 gap-3">
              <Field id="ano" label="Ano" type="number" value={form.ano} onChange={mudar("ano")} required />
              <Field id="valor" label="Diária (R$)" type="number" step="0.01" min="0.01" value={form.valorDiaria} onChange={mudar("valorDiaria")} required />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setModal(null)} className={btnSecundario}>Cancelar</button>
              <button type="submit" disabled={enviando} className={btnPrimario}>{enviando ? "Salvando..." : "Salvar carro"}</button>
            </div>
          </form>
        </Modal>
      )}

      {modal?.tipo === "excluir" && (
        <Modal titulo="Excluir carro" onClose={() => setModal(null)}>
          <Alert aviso={erroModal} />
          <p className="text-sm">
            Excluir <strong>{modal.car.marca} {modal.car.modelo}</strong>? Esta ação não pode ser desfeita.
          </p>
          <div className="mt-6 flex justify-end gap-2">
            <button onClick={() => setModal(null)} className={btnSecundario}>Cancelar</button>
            <button onClick={excluir} disabled={enviando} className={btnPerigo}>{enviando ? "Excluindo..." : "Excluir carro"}</button>
          </div>
        </Modal>
      )}

      {modal?.tipo === "reservar" && (
        <Modal titulo={`Reservar ${modal.car.modelo}`} onClose={() => setModal(null)}>
          <Alert aviso={erroModal} />
          <form onSubmit={reservar} className="space-y-3">
            <Field id="inicio" label="Retirada" type="date" min={hoje()} value={datas.dataInicio} onChange={(e) => setDatas({ ...datas, dataInicio: e.target.value })} required />
            <Field id="fim" label="Devolução" type="date" min={datas.dataInicio || hoje()} value={datas.dataFim} onChange={(e) => setDatas({ ...datas, dataFim: e.target.value })} required />
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setModal(null)} className={btnSecundario}>Cancelar</button>
              <button type="submit" disabled={enviando} className={btnPrimario}>{enviando ? "Reservando..." : "Confirmar reserva"}</button>
            </div>
          </form>
        </Modal>
      )}
    </>
  );
}
