import api from './index';

export const listarAlunos = () => api.get('/aluno');
export const selecionarAluno = (id) => api.get(`/aluno/${id}`);
export const inserirAluno = (dados) => api.post('/aluno', dados);
export const atualizarAluno = (id, dados) => api.put(`/aluno/${id}`, dados);
export const excluirAluno = (id) => api.delete(`/aluno/${id}`);
