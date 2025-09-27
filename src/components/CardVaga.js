"use client";

export default function CardVaga({ titulo, empresa, descricao, onClick }) {
  return (
    <div className="card mb-3 shadow-sm">
      <div className="card-body">
        <h5 className="card-title">{titulo}</h5>
        <h6 className="card-subtitle mb-2 text-muted">{empresa}</h6>
        <p className="card-text">{descricao}</p>
        <button className="btn btn-primary" onClick={onClick}>Ver Detalhes</button>
      </div>
    </div>
  );
}
