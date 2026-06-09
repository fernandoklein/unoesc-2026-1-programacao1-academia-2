import React from 'react';
import { NavLink } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <span className="navbar-brand fw-bold">🏋️ Academia</span>
        <div className="navbar-nav ms-auto">
          <NavLink
            to="/alunos"
            className={({ isActive }) =>
              'nav-link px-3' + (isActive ? ' active fw-semibold' : '')
            }
          >
            Alunos
          </NavLink>
          <NavLink
            to="/planos"
            className={({ isActive }) =>
              'nav-link px-3' + (isActive ? ' active fw-semibold' : '')
            }
          >
            Planos
          </NavLink>
          <NavLink
            to="/matriculas"
            className={({ isActive }) =>
              'nav-link px-3' + (isActive ? ' active fw-semibold' : '')
            }
          >
            Matrículas
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
