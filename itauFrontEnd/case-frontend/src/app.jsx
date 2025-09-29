import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home/Home";
import ClientList from "./pages/home/ClientList";
import ClientDetails from "./pages/home/ClientDetails";
import EditClient from "./pages/home/EditClient";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/list-clients" element={<ClientList />} />
        <Route path="/client-details/:id" element={<ClientDetails />} />
        <Route path="/edit-client/:id" element={<EditClient />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
