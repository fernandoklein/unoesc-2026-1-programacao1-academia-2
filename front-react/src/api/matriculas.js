import api from './index';

export const listarMatriculas = () => api.get('/matricula');
export const selecionarMatricula = (id) => api.get(`/matricula/${id}`);
export const inserirMatricula = (dados) => api.post('/matricula', dados);
export const excluirMatricula = (id) => api.delete(`/matricula/${id}`);
