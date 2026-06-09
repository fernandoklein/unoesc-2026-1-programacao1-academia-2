import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { selecionarAluno } from '../../api/alunos';

export default function AlunoDetalhe() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [aluno, setAluno] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    selecionarAluno(id)
      .then(r => setAluno(r.data))
      .catch(() => navigate('/alunos'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  if (loading) return <div className="container mt-4">Carregando...</div>;

  return (
    <div className="container mt-4" style={{ maxWidth: 500 }}>
      <button className="btn btn-secondary btn-sm mb-3" onClick={() => navigate('/alunos')}>
        ← Voltar
      </button>
      <div className="card shadow-sm">
        <div className="card-header bg-primary text-white">
          <h5 className="mb-0">Detalhes do Aluno</h5>
        </div>
        <div className="card-body">
          <p><strong>ID:</strong> {aluno.idaluno}</p>
          <p><strong>Nome:</strong> {aluno.nome}</p>
          <p><strong>Email:</strong> {aluno.email}</p>
          <p><strong>Telefone:</strong> {aluno.telefone || '-'}</p>
        </div>
      </div>
    </div>
  );
}
