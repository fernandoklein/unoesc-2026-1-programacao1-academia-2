import React, { useState, useEffect } from 'react';

const VAZIO = { nome: '', duracao_meses: '', valor: '' };

export default function PlanoForm({ onSalvar, editando, onCancelar, loading }) {
  const [form, setForm] = useState(VAZIO);

  useEffect(() => {
    setForm(editando
      ? { nome: editando.nome, duracao_meses: editando.duracao_meses, valor: editando.valor }
      : VAZIO
    );
  }, [editando]);

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSalvar(form);
  }

  return (
    <div className="card shadow-sm mb-4">
      <div className="card-header bg-success text-white">
        <h5 className="mb-0">{editando ? 'Editar Plano' : 'Novo Plano'}</h5>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-4">
              <label className="form-label">Nome do Plano</label>
              <input
                className="form-control"
                name="nome"
                value={form.nome}
                onChange={handleChange}
                placeholder="Ex: Plano Mensal"
                required
              />
            </div>
            <div className="col-md-4">
              <label className="form-label">Duração (meses)</label>
              <input
                className="form-control"
                name="duracao_meses"
                type="number"
                min="1"
                value={form.duracao_meses}
                onChange={handleChange}
                placeholder="Ex: 1, 3, 12"
                required
              />
            </div>
            <div className="col-md-4">
              <label className="form-label">Valor (R$)</label>
              <input
                className="form-control"
                name="valor"
                type="number"
                step="0.01"
                min="0"
                value={form.valor}
                onChange={handleChange}
                placeholder="Ex: 99.90"
                required
              />
            </div>
          </div>
          <div className="mt-3 d-flex gap-2">
            <button className="btn btn-success" type="submit" disabled={loading}>
              {loading ? 'Salvando...' : editando ? 'Atualizar' : 'Salvar'}
            </button>
            {editando && (
              <button className="btn btn-secondary" type="button" onClick={onCancelar}>
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
