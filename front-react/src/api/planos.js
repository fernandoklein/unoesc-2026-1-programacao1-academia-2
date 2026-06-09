import api from './index';

export const listarPlanos = () => api.get('/plano');
export const selecionarPlano = (id) => api.get(`/plano/${id}`);
export const inserirPlano = (dados) => api.post('/plano', dados);
export const atualizarPlano = (id, dados) => api.put(`/plano/${id}`, dados);
export const excluirPlano = (id) => api.delete(`/plano/${id}`);
