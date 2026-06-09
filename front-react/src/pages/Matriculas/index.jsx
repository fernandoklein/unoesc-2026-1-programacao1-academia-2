import React, { useState, useEffect, useCallback } from 'react';
import { listarMatriculas, inserirMatricula, excluirMatricula } from '../../api/matriculas';
import { useToast } from '../../contexts/ToastContext';
import MatriculaForm from './MatriculaForm';
import MatriculaTabela from './MatriculaTabela';

export default function Matriculas() {
  const [matriculas, setMatriculas] = useState([]);
  const [loadingLista, setLoadingLista] = useState(true);
  const [loadingForm, setLoadingForm] = useState(false);
  const { addToast } = useToast();

  const carregar = useCallback(async () => {
    setLoadingLista(true);
    try {
      const { data } = await listarMatriculas();
      setMatriculas(data);
    } catch {
      addToast('Erro ao carregar matrículas.', 'danger');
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
      await inserirMatricula(form);
      addToast('Matrícula realizada com sucesso!');
      carregar();
    } catch (err) {
      addToast(err.response?.data?.erro || 'Erro ao realizar matrícula.', 'danger');
    } finally {
      setLoadingForm(false);
    }
  }

  async function handleExcluir(id) {
    if (!window.confirm('Deseja cancelar esta matrícula?')) return;
    try {
      await excluirMatricula(id);
      addToast('Matrícula cancelada com sucesso!');
      carregar();
    } catch (err) {
      addToast(err.response?.data?.erro || 'Erro ao cancelar matrícula.', 'danger');
    }
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Matrículas</h2>
      <MatriculaForm onSalvar={handleSalvar} loading={loadingForm} />
      <MatriculaTabela
        matriculas={matriculas}
        onExcluir={handleExcluir}
        loading={loadingLista}
      />
    </div>
  );
}
