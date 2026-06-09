import React from 'react';
import { useNavigate } from 'react-router-dom';

export default function AlunoTabela({ alunos, onEditar, onExcluir, loading }) {
  const navigate = useNavigate();
  if (loading) {
    return <p className="text-center text-muted py-4">Carregando alunos...</p>;
  }

  if (!alunos.length) {
    return <p className="text-center text-muted py-4">Nenhum aluno cadastrado.</p>;
  }

  return (
    <div className="table-responsive">
      <table className="table table-striped table-hover align-middle">
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Nome</th>
            <th>Email</th>
            <th>Telefone</th>
            <th className="text-center">Ações</th>
          </tr>
        </thead>
        <tbody>
          {alunos.map(a => (
            <tr key={a.idaluno}>
              <td>{a.idaluno}</td>
              <td>{a.nome}</td>
              <td>{a.email}</td>
              <td>{a.telefone || '-'}</td>
              <td className="text-center">
                <button
                  className="btn btn-sm btn-outline-info me-2"
                  onClick={() => navigate(`/alunos/${a.idaluno}`)}
                >
                  Detalhes
                </button>
                <button
                  className="btn btn-sm btn-outline-warning me-2"
                  onClick={() => onEditar(a)}
                >
                  Editar
                </button>
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => onExcluir(a.idaluno)}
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
