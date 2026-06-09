import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function PlanoTabela({ planos, onEditar, onExcluir, loading }) {
  const navigate = useNavigate();
  if (loading) {
    return <p className="text-center text-muted py-4">Carregando planos...</p>;
  }

  if (!planos.length) {
    return <p className="text-center text-muted py-4">Nenhum plano cadastrado.</p>;
  }

  return (
    <div className="table-responsive">
      <table className="table table-striped table-hover align-middle">
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Nome</th>
            <th>Duração</th>
            <th>Valor</th>
            <th className="text-center">Ações</th>
          </tr>
        </thead>
        <tbody>
          {planos.map(p => (
            <tr key={p.idplano}>
              <td>{p.idplano}</td>
              <td>{p.nome}</td>
              <td>{p.duracao_meses} {p.duracao_meses === 1 ? 'mês' : 'meses'}</td>
              <td>R$ {Number(p.valor).toFixed(2)}</td>
              <td className="text-center">
                <button
                  className="btn btn-sm btn-outline-info me-2"
                  onClick={() => navigate(`/planos/${p.idplano}`)}
                >
                  Detalhes
                </button>
                <button
                  className="btn btn-sm btn-outline-warning me-2"
                  onClick={() => onEditar(p)}
                >
                  Editar
                </button>
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => onExcluir(p.idplano)}
                >
                  Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
