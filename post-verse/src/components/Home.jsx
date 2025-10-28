import React from "react";
import ListaUsuarios from "../components/ListaUsuarios.jsx";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold text-center mb-6">Catálogo Interativo</h1>
      <ListaUsuarios />
    </div>
  );
}
