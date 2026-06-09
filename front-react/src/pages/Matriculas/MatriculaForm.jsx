import React, { useState, useEffect } from 'react';
import { listarAlunos } from '../../api/alunos';
import { listarPlanos } from '../../api/planos';

const VAZIO = { idaluno: '', idplano: '', data_inicio: '' };

export default function MatriculaForm({ onSalvar, loading }) {
  const [form, setForm] = useState(VAZIO);
  const [alunos, setAlunos] = useState([]);
  const [planos, setPlanos] = useState([]);

  useEffect(() => {
    listarAlunos().then(r => setAlunos(r.data)).catch(() => {});
    listarPlanos().then(r => setPlanos(r.data)).catch(() => {});
  }, []);

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSalvar(form);
    setForm(VAZIO);
  }

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-header bg-warning text-dark">
        <h5 className="mb-0">Nova Matrícula</h5>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-4">
              <label className="form-label">Aluno</label>
              <select
                className="form-select"
                name="idaluno"
                value={form.idaluno}
                onChange={handleChange}
                required
              >
                <option value="">Selecione um aluno...</option>
                {alunos.map(a => (
                  <option key={a.idaluno} value={a.idaluno}>{a.nome}</option>
                ))}
              </select>
            </div>
            <div className="col-md-4">
              <label className="form-label">Plano</label>
              <select
                className="form-select"
                name="idplano"
                value={form.idplano}
                onChange={handleChange}
                required
              >
                <option value="">Selecione um plano...</option>
                {planos.map(p => (
                  <option key={p.idplano} value={p.idplano}>
                    {p.nome} — R$ {Number(p.valor).toFixed(2)}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-md-4">
              <label className="form-label">Data de Início</label>
              <input
                className="form-control"
                type="date"
                name="data_inicio"
                value={form.data_inicio}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="mt-3">
            <button className="btn btn-warning" type="submit" disabled={loading}>
              {loading ? 'Salvando...' : 'Matricular'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
