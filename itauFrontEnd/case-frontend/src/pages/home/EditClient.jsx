import React, { useEffect, useState } from "react";
import axios from "axios";
import itauLogo from "../../assets/itauUnibanco_Logo.png";
import { useNavigate, useParams } from "react-router-dom";
import "./style.css";

function EditClient() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [cliente, setCliente] = useState(null);
  const [novoEmail, setNovoEmail] = useState("");
  const [novoNome, setNovoNome] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    axios.get(`http://localhost:8080/clientes/${id}`).then((res) => {
      setCliente(res.data);
      setNovoEmail(res.data.email);
      setNovoNome(res.data.nome);
    });
  }, [id]);

  async function salvarEdicao() {
    try {
      await axios.put(`http://localhost:8080/clientes/${id}`, {
        nome: novoNome,
        email: novoEmail,
      });
      setStatus("Dados atualizados!");
      navigate(`/client-details/${id}`);
    } catch (err) {
      setStatus(err.response?.data?.error || "Erro ao atualizar.");
    }
  }

  if (!cliente) return <div className="container">Carregando...</div>;

  return (
    <div className="container">
      <img src={itauLogo} alt="Itaú" className="logo-itau" />
      <h2 className="titulo">Editar Cliente</h2>
      <input
        className="campo"
        type="text"
        value={novoNome}
        onChange={(e) => setNovoNome(e.target.value)}
        placeholder="Nome"
      />
      <input
        className="campo"
        type="email"
        value={novoEmail}
        onChange={(e) => setNovoEmail(e.target.value)}
        placeholder="E-mail"
      />
      <button className="btn-azul" onClick={salvarEdicao}>
        Salvar
      </button>
      {status && <div className="status-area">{status}</div>}
    </div>
  );
}

export default EditClient;
