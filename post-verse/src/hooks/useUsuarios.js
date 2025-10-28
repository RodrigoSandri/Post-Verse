import { useState, useEffect } from "react";

export function useUsuarios(cadastroInicial = []) {
  const [usuarios, setUsuarios] = useState(() => {
    const dadosSalvos = localStorage.getItem("usuarios");
    return dadosSalvos ? JSON.parse(dadosSalvos) : cadastroInicial;
  });

  const adicionarUsuario = (usuario) => {
    const novoUsuario = { id: Date.now(), ...usuario }; // garante ID único
    setUsuarios((prev) => [...prev, novoUsuario]);
  };

  const removerUsuario = (id) => {
    setUsuarios((prev) => prev.filter((usuario) => usuario.id !== id));
  };

  useEffect(() => {
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
  }, [usuarios]);

  return { usuarios, setUsuarios, adicionarUsuario, removerUsuario };
}
