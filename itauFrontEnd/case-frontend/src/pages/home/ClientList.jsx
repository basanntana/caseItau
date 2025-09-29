import React, { useEffect, useState } from "react";
import itauLogo from "../../assets/itauUnibanco_Logo.png";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./style.css";

function ClientList() {
  const [clientes, setClientes] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:8080/clientes")
      .then((res) => setClientes(res.data))
      .catch(() => setClientes([]));
  }, []);

  function goToDetails(id) {
    navigate(`/client-details/${id}`);
  }

  function goToHome() {
    navigate("/");
  }

  return (
    <div className="container">
      <img src={itauLogo} alt="Itaú" className="logo-itau" />
      <h2 className="titulo">Lista de Clientes</h2>
      <table className="table-clientes">
        <thead>
          <tr>
            <th>Nome</th>
            <th>E-mail</th>
            <th>Saldo</th>
          </tr>
        </thead>
        <tbody>
          {clientes.map((cliente) => (
            <tr
              key={cliente.id}
              onClick={() => goToDetails(cliente.id)}
              style={{ cursor: "pointer" }}
            >
              <td>{cliente.nome}</td>
              <td>{cliente.email}</td>
              <td>
                {cliente.saldo.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {/* Botões agora estão lado a lado usando uma div flex */}
      <div className="linha-btn">
        <button className="btn-azul" onClick={goToHome}>
          Novo Cliente
        </button>
        <button className="btn-azul" onClick={() => navigate("/")}>
          Voltar
        </button>
      </div>
        
    </div>
  );
}

export default ClientList;
