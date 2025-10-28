useEffect(() => {
  async function buscarDados() {
    setLoading(true);
    setErro(null);
    try {
      const resposta = await fetch(url);
      if (!resposta.ok) throw new Error("Erro ao buscar dados da API");
      const json = await resposta.json();
      setDados(json);
    } catch (error) {
      setErro(error.message);
    } finally {
      setLoading(false);
    }
  }

  buscarDados();
}, [url]);
