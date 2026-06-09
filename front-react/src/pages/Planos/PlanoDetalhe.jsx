import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { selecionarPlano } from '../../api/planos';

export default function PlanoDetalhe() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [plano, setPlano] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    selecionarPlano(id)
      .then(r => setPlano(r.data))
      .catch(() => navigate('/planos'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  if (loading) return <div className="container mt-4">Carregando...</div>;

  return (
    <div className="container mt-4" style={{ maxWidth: 500 }}>
      <button className="btn btn-secondary btn-sm mb-3" onClick={() => navigate('/planos')}>
        ← Voltar
      </button>
      <div className="card shadow-sm">
        <div className="card-header bg-success text-white">
          <h5 className="mb-0">Detalhes do Plano</h5>
        </div>
        <div className="card-body">
          <p><strong>ID:</strong> {plano.idplano}</p>
          <p><strong>Nome:</strong> {plano.nome}</p>
          <p><strong>Duração:</strong> {plano.duracao_meses} {plano.duracao_meses === 1 ? 'mês' : 'meses'}</p>
          <p><strong>Valor:</strong> R$ {Number(plano.valor).toFixed(2)}</p>
        </div>
      </div>
    </div>
  );
}
