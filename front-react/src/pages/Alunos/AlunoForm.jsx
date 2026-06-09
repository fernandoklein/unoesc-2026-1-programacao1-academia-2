import React, { useState, useEffect } from 'react';

const VAZIO = { nome: '', email: '', telefone: '' };

export default function AlunoForm({ onSalvar, editando, onCancelar, loading }) {
  const [form, setForm] = useState(VAZIO);

  useEffect(() => {
    setForm(editando ? { nome: editando.nome, email: editando.email, telefone: editando.telefone || '' } : VAZIO);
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
      <div className="card-header bg-primary text-white">
        <h5 className="mb-0">{editando ? 'Editar Aluno' : 'Novo Aluno'}</h5>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit}>
          <div className="row g-3">
            <div className="col-md-4">
              <label className="form-label">Nome</label>
              <input
                className="form-control"
                name="nome"
                value={form.nome}
                onChange={handleChange}
                placeholder="Ex: João da Silva"
                required
              />
            </div>
            <div className="col-md-4">
              <label className="form-label">Email</label>
              <input
                className="form-control"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Ex: joao@email.com"
                required
              />
            </div>
            <div className="col-md-4">
              <label className="form-label">Telefone</label>
              <input
                className="form-control"
                name="telefone"
                value={form.telefone}
                onChange={handleChange}
                placeholder="Ex: 49999999999"
              />
            </div>
          </div>
          <div className="mt-3 d-flex gap-2">
            <button className="btn btn-primary" type="submit" disabled={loading}>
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
