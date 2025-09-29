import React, { useState } from "react";
import itauLogo from "../../assets/itauUnibanco_Logo.png";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./style.css";

function Home() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();
  const [status, setStatus] = useState("");
  const [showModal, setShowModal] = useState(false);

  async function cadastrarCliente() {
    if (!nome || !email) {
      setStatus("Preencha nome e email.");
      setShowModal(true);
      return;
    }
    try {
      await axios.post("http://localhost:8080/clientes", { nome, email });
      setStatus("Cliente cadastrado com sucesso!");
      navigate("/list-clients");
    } catch (error) {
      setStatus(error.response?.data?.error || "Erro ao cadastrar.");
      // Se erro for relacionado ao e-mail duplicado, exibe o popup
      if (
        error.response?.data?.error === "E-mail já cadastrado" ||
        error.response?.data?.error?.includes("email")
      ) {
        setShowModal(true);
      }
    }
  }

  function fecharModal() {
    setShowModal(false);
  }

  return (
    <div className="container">
      <img src={itauLogo} alt="Logo Itaú" className="logo-itau" />
      <h2 className="titulo">Cadastro de Cliente</h2>
      <input
        className="campo"
        type="text"
        placeholder="Nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />
      <input
        className="campo"
        type="email"
        placeholder="E-mail"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <button
        className="btn-azul btn-centralizado"
        style={{ marginTop: "14px" }}
        onClick={cadastrarCliente}
      >
        Cadastrar
      </button>
      {status && !showModal && <div className="status-area">{status}</div>}
      {/* Modal de aviso */}
      {showModal && (
        <div className="modal">
          <div className="modal-content">
            <span className="close" onClick={fecharModal}>
              &times;
            </span>
            <h3>Atenção</h3>
            <p style={{ color: "#ff6900", marginBottom: "10px" }}>
              {status === "E-mail já cadastrado"
                ? "Este e-mail já está cadastrado. Tente outro."
                : status}
            </p>
            <button className="btn-modal" onClick={fecharModal}>
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
