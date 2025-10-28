import React from "react";

export function SearchForm({ valor, onChange, onAdicionar }) {
  function handleSubmit(e) {
    e.preventDefault();
    onAdicionar();
  }

  return (
    <form onSubmit={handleSubmit} className="flex mb-4 gap-2">
      <input
        type="text"
        placeholder="Digite o nome do usuário"
        value={valor}
        onChange={onChange}
        className="flex-1 border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        aria-label="Nome do usuário"
      />
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
      >
        Adicionar
      </button>
    </form>
  );
}
