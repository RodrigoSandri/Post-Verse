import React from "react";
import { ItemCard } from "./ItemCard";

export function ItemList({ usuarios, onRemover }) {
  if (usuarios.length === 0)
    return <h2 className="text-center text-gray-700">Sem usuários cadastrados</h2>;

  return (
    <ul className="space-y-2">
      {usuarios.map((usuario) => (
          <ItemCard key={usuario.id} usuario={usuario} onRemover={onRemover} />
      ))}
    </ul>
  );
}
