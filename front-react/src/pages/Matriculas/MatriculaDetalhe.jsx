import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { selecionarMatricula } from '../../api/matriculas';

export default function MatriculaDetalhe() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [m, setM] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    selecionarMatricula(id)
      .then(r => setM(r.data))
      .catch(() => navigate('/matriculas'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  if (loading) return <div className="container mt-4">Carregando...</div>;

  const vencida = new Date(m.data_vencimento) < new Date();

  return (
    <div className="container mt-4" style={{ maxWidth: 500 }}>
      <button className="btn btn-secondary btn-sm mb-3" onClick={() => navigate('/matriculas')}>
        ← Voltar
      </button>
      <div className="card shadow-sm">
        <div className="card-header bg-warning text-dark">
          <h5 className="mb-0">Detalhes da Matrícula</h5>
        </div>
        <div className="card-body">
          <p><strong>ID:</strong> {m.idmatricula}</p>
          <p><strong>Aluno:</strong> {m.aluno?.nome}</p>
          <p><strong>Plano:</strong> {m.plano?.nome}</p>
          <p><strong>Início:</strong> {m.data_inicio}</p>
          <p><strong>Vencimento:</strong> {m.data_vencimento}</p>
          <p>
            <strong>Status:</strong>{' '}
            <span className={`badge ${vencida ? 'bg-danger' : 'bg-success'}`}>
              {vencida ? 'Vencida' : 'Ativa'}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
