// src/components/Navbar/Navbar.tsx

import { useState } from 'react';
// 1. Agrega esta línea de importación para traer los links y los tipos:
import { TRONEX_NAV_LINKS } from './navConfig'; 
import { NavItem } from './NavItem';
import './Navbar.css';

// Modificación sutil de los Props del Navbar (Lifting State Up)
interface NavbarProps {
  activeTab: string;
  onTabChange: (id: string) => void;
}

export default function Navbar({ activeTab, onTabChange }: NavbarProps) {
  return (
    <nav className="tronex-navbar">
      <div className="navbar-container">
        {/* Branding / Logo de la Empresa */}
        <div className="navbar-brand">
          <span className="brand-bold">TRONEX</span>
          <span className="brand-divider">|</span>
          <span className="brand-subtitle">Mesas de Ayuda</span>
        </div>

        {/* Lista de Navegación usando los datos importados */}
        <ul className="navbar-menu">
          {TRONEX_NAV_LINKS.map((link) => (
            <NavItem
              key={link.id}
              item={link}
              isActive={activeTab === link.id}
              onClick={onTabChange} // Eleva el estado al contenedor superior (App.tsx)
            />
          ))}
        </ul>
      </div>
    </nav>
  );
}