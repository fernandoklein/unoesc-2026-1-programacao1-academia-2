import React, { useState, useEffect, useCallback } from 'react';
import { listarAlunos, inserirAluno, atualizarAluno, excluirAluno } from '../../api/alunos';
import { useToast } from '../../contexts/ToastContext';
import AlunoForm from './AlunoForm';
import AlunoTabela from './AlunoTabela';

export default function Alunos() {
  const [alunos, setAlunos] = useState([]);
  const [editando, setEditando] = useState(null);
  const [loadingLista, setLoadingLista] = useState(true);
  const [loadingForm, setLoadingForm] = useState(false);
  const { addToast } = useToast();

  const carregar = useCallback(async () => {
    setLoadingLista(true);
    try {
      const { data } = await listarAlunos();
      setAlunos(data);
    } catch {
      addToast('Erro ao carregar alunos.', 'danger');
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
        await atualizarAluno(editando.idaluno, form);
        addToast('Aluno atualizado com sucesso!');
      } else {
        await inserirAluno(form);
        addToast('Aluno cadastrado com sucesso!');
      }
      setEditando(null);
      carregar();
    } catch (err) {
      addToast(err.response?.data?.erro || 'Erro ao salvar aluno.', 'danger');
    } finally {
      setLoadingForm(false);
    }
  }

  async function handleExcluir(id) {
    if (!window.confirm('Deseja excluir este aluno?')) return;
    try {
      await excluirAluno(id);
      addToast('Aluno excluído com sucesso!');
      carregar();
    } catch (err) {
      addToast(err.response?.data?.erro || 'Erro ao excluir aluno.', 'danger');
    }
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Alunos</h2>
      <AlunoForm
        onSalvar={handleSalvar}
        editando={editando}
        onCancelar={() => setEditando(null)}
        loading={loadingForm}
      />
      <AlunoTabela
        alunos={alunos}
        onEditar={setEditando}
        onExcluir={handleExcluir}
        loading={loadingLista}
      />
    </div>
  );
}
