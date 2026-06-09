import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastProvider } from './contexts/ToastContext';
import Navbar from './components/Navbar';
import Alunos from './pages/Alunos';
import AlunoDetalhe from './pages/Alunos/AlunoDetalhe';
import Planos from './pages/Planos';
import PlanoDetalhe from './pages/Planos/PlanoDetalhe';
import Matriculas from './pages/Matriculas';
import MatriculaDetalhe from './pages/Matriculas/MatriculaDetalhe';
import './App.css';

function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Navigate to="/alunos" replace />} />
          <Route path="/alunos" element={<Alunos />} />
          <Route path="/alunos/:id" element={<AlunoDetalhe />} />
          <Route path="/planos" element={<Planos />} />
          <Route path="/planos/:id" element={<PlanoDetalhe />} />
          <Route path="/matriculas" element={<Matriculas />} />
          <Route path="/matriculas/:id" element={<MatriculaDetalhe />} />
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  );
}

export default App;
