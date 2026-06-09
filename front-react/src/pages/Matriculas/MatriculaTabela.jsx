import React from 'react';
import { useNavigate } from 'react-router-dom';

function statusBadge(dataVencimento) {
  const hoje = new Date();
  const venc = new Date(dataVencimento);
  return venc >= hoje
    ? <span className="badge bg-success">Ativa</span>
    : <span className="badge bg-danger">Vencida</span>;
}

function formatarData(data) {
  if (!data) return '-';
  const [ano, mes, dia] = data.split('-');
  return `${dia}/${mes}/${ano}`;
}

export default function MatriculaTabela({ matriculas, onExcluir, loading }) {
  const navigate = useNavigate();
  if (loading) {
    return <p className="text-center text-muted py-4">Carregando matrículas...</p>;
  }

  if (!matriculas.length) {
    return <p className="text-center text-muted py-4">Nenhuma matrícula cadastrada.</p>;
  }

  return (
    <div className="table-responsive">
      <table className="table table-striped table-hover align-middle">
        <thead className="table-dark">
          <tr>
            <th>#</th>
            <th>Aluno</th>
            <th>Plano</th>
            <th>Início</th>
            <th>Vencimento</th>
            <th>Status</th>
            <th className="text-center">Ações</th>
          </tr>
        </thead>
        <tbody>
          {matriculas.map(m => (
            <tr key={m.idmatricula}>
              <td>{m.idmatricula}</td>
              <td>{m.aluno?.nome || '-'}</td>
              <td>{m.plano?.nome || '-'}</td>
              <td>{formatarData(m.data_inicio)}</td>
              <td>{formatarData(m.data_vencimento)}</td>
              <td>{statusBadge(m.data_vencimento)}</td>
              <td className="text-center">
                <button
                  className="btn btn-sm btn-outline-info me-2"
                  onClick={() => navigate(`/matriculas/${m.idmatricula}`)}
                >
                  Detalhes
                </button>
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => onExcluir(m.idmatricula)}
                >
                  Cancelar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
