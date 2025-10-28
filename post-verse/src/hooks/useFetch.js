import { useState, useEffect } from "react";

export function useFetch(url) {
  const [dados, setDados] = useState([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState(null);

  useEffect(() => {
    fetch(url)
      .then(res => {
        if (!res.ok) throw new Error("Erro ao buscar dados");
        return res.json();
      })
      .then(data => setDados(data))
      .catch(err => setErro(err))
      .finally(() => setLoading(false));
  }, [url]);

  return { dados, loading, erro };
}
