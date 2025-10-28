import React, { useState, useEffect } from "react";
import { useFetch } from "../hooks/useFetch";
import { ItemList } from "./ItemList";

export default function ListaUsuarios() {
  const { dados, loading, erro } = useFetch(
    "https://jsonplaceholder.typicode.com/users"
  );

  const [usuarios, setUsuarios] = useState([]);
  const [filtro, setFiltro] = useState("");
  const [novoNome, setNovoNome] = useState(""); // estado para o novo usuário

  useEffect(() => {
    if (dados) setUsuarios(dados);
  }, [dados]);

  const removerUsuario = (id) => {
    setUsuarios(usuarios.filter((usuario) => usuario.id !== id));
  };

  const adicionarUsuario = () => {
    if (novoNome.trim() === "") return;

    const novoUsuario = {
      id: Date.now(), 
      name: novoNome,
    };

    setUsuarios([novoUsuario, ...usuarios]);
    setNovoNome("");
  };

 
  const usuariosFiltrados = usuarios.filter((usuario) =>
    usuario.name.toLowerCase().includes(filtro.toLowerCase())
  );

  if (loading) return <p>Carregando usuários...</p>;
  if (erro) return <p>Erro ao carregar usuários.</p>;

  return (
    <div className="max-w-md mx-auto p-4">
      <input
        type="text"
        placeholder="Pesquisar usuário..."
        value={filtro}
        onChange={(e) => setFiltro(e.target.value)}
        className="w-full mb-4 p-2 border rounded"
      />

     
      <div className="flex mb-4 gap-2">
        <input
          type="text"
          placeholder="Novo usuário"
          value={novoNome}
          onChange={(e) => setNovoNome(e.target.value)}
          className="flex-1 p-2 border rounded"
        />
        <button
          onClick={adicionarUsuario}
          className="bg-blue-500 text-white px-4 rounded"
        >
          Adicionar
        </button>
      </div>

      
      <ItemList usuarios={usuariosFiltrados} onRemover={removerUsuario} />
    </div>
  );
}
