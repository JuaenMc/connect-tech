"use client";

import CardVaga from "../../components/CardVaga";

export default function Vagas() {
  const handleDetails = (titulo) => {
    alert(`Detalhes da vaga: ${titulo}`);
  };

  return (
    <>
      <h1 className="mb-4">Vagas Disponíveis</h1>
      <CardVaga 
        titulo="Desenvolvedor Frontend" 
        empresa="TechCorp" 
        descricao="Experiência em React e Next.js" 
        onClick={() => handleDetails("Desenvolvedor Frontend")} 
      />
      <CardVaga 
        titulo="Engenheiro de Dados" 
        empresa="DataSolutions" 
        descricao="Experiência com Python e SQL" 
        onClick={() => handleDetails("Engenheiro de Dados")} 
      />
    </>
  );
}

