import React, { useEffect, useState } from "react";
import itauLogo from "../../assets/itauUnibanco_Logo.png";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "./style.css";

function ClientDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [cliente, setCliente] = useState(null);
  const [valor, setValor] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    axios
      .get(`http://localhost:8080/clientes/${id}`)
      .then((res) => setCliente(res.data))
      .catch(() => setCliente(null));
  }, [id]);

  async function depositar() {
    const v = parseFloat(valor);
    if (isNaN(v) || v <= 0) {
      setStatus("Valor inválido.");
      return;
    }
    try {
      await axios.post(`http://localhost:8080/clientes/${id}/depositar`, {
        valor: v,
      });
      setStatus("Depósito realizado.");
      // refresh
      const res = await axios.get(`http://localhost:8080/clientes/${id}`);
      setCliente(res.data);
      setValor("");
    } catch (err) {
      setStatus(err.response?.data?.error || "Erro ao depositar.");
    }
  }

  async function sacar() {
    const v = parseFloat(valor);
    if (isNaN(v) || v <= 0) {
      setStatus("Valor inválido.");
      return;
    }
    try {
      await axios.post(`http://localhost:8080/clientes/${id}/sacar`, {
        valor: v,
      });
      setStatus("Saque realizado.");
      // refresh
      const res = await axios.get(`http://localhost:8080/clientes/${id}`);
      setCliente(res.data);
      setValor("");
    } catch (err) {
      setStatus(err.response?.data?.error || "Erro ao sacar.");
    }
  }

  async function excluirCliente() {
    try {
      await axios.delete(`http://localhost:8080/clientes/${id}`);
      navigate("/list-clients");
    } catch {
      setStatus("Erro ao excluir.");
    }
  }

  function editarCliente() {
    navigate(`/edit-client/${id}`);
  }

  function goBack() {
    navigate("/list-clients");
  }

  if (!cliente) return <div className="container">Cliente não encontrado.</div>;

  return (
    <div className="container">
      <img src={itauLogo} alt="Itaú" className="logo-itau" />
      <h2 className="titulo">Detalhes do Cliente</h2>
      <div className="detalhes-box">
        <p>
          <strong>Nome:</strong> {cliente.nome}
        </p>
        <p>
          <strong>Email:</strong> {cliente.email}
        </p>
        <p>
          <strong>Saldo:</strong>{" "}
          {cliente.saldo.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
          })}
        </p>
        <div className="linha-btn">
          <input
            type="number"
            value={valor}
            onChange={(e) => setValor(e.target.value)}
            placeholder="Valor"
            className="campo"
          />
          <button className="btn-laranja" onClick={depositar}>
            Depositar
          </button>
          <button className="btn-laranja" onClick={sacar}>
            Sacar
          </button>
        </div>
        {status && <div className="status-area">{status}</div>}
        <div className="linha-btn">
          <button className="btn-azul" onClick={editarCliente}>
            Editar
          </button>
          <button className="btn-azul" onClick={excluirCliente}>
            Excluir
          </button>
          <button className="btn-azul" onClick={goBack}>
            Voltar
          </button>
        </div>
      </div>
    </div>
  );
}

export default ClientDetails;
