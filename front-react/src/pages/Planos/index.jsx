import React, { useState, useEffect, useCallback } from 'react';
import { listarPlanos, inserirPlano, atualizarPlano, excluirPlano } from '../../api/planos';
import { useToast } from '../../contexts/ToastContext';
import PlanoForm from './PlanoForm';
import PlanoTabela from './PlanoTabela';

export default function Planos() {
  const [planos, setPlanos] = useState([]);
  const [editando, setEditando] = useState(null);
  const [loadingLista, setLoadingLista] = useState(true);
  const [loadingForm, setLoadingForm] = useState(false);
  const { addToast } = useToast();

  const carregar = useCallback(async () => {
    setLoadingLista(true);
    try {
      const { data } = await listarPlanos();
      setPlanos(data);
    } catch {
      addToast('Erro ao carregar planos.', 'danger');
    } finally {
      setLoadingLista(false);
    }
  }, [addToast]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  async function handleSalvar(form) {
    setLoadingForm(true);
    try {
      if (editando) {
        await atualizarPlano(editando.idplano, form);
        addToast('Plano atualizado com sucesso!');
      } else {
        await inserirPlano(form);
        addToast('Plano cadastrado com sucesso!');
      }
      setEditando(null);
      carregar();
    } catch (err) {
      addToast(err.response?.data?.erro || 'Erro ao salvar plano.', 'danger');
    } finally {
      setLoadingForm(false);
    }
  }

  async function handleExcluir(id) {
    if (!window.confirm('Deseja excluir este plano?')) return;
    try {
      await excluirPlano(id);
      addToast('Plano excluído com sucesso!');
      carregar();
    } catch (err) {
      addToast(err.response?.data?.erro || 'Erro ao excluir plano.', 'danger');
    }
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Planos</h2>
      <PlanoForm
        onSalvar={handleSalvar}
        editando={editando}
        onCancelar={() => setEditando(null)}
        loading={loadingForm}
      />
      <PlanoTabela
        planos={planos}
        onEditar={setEditando}
        onExcluir={handleExcluir}
        loading={loadingLista}
      />
    </div>
  );
}
