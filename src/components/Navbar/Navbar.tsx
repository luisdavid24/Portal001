import { useState } from 'react';
import { TRONEX_NAV_LINKS } from './navConfig';
import { NavItem } from './NavItem';
import './Navbar.css';

export default function Navbar() {
  // Estado para controlar qué mesa de ayuda está seleccionada actualmente
  const [activeTab, setActiveTab] = useState<string>(TRONEX_NAV_LINKS[0].id);

  return (
    <nav className="tronex-navbar">
      <div className="navbar-container">
        {/* Branding / Logo de la Empresa */}
        <div className="navbar-brand">
          <span className="brand-bold">TRONEX</span>
          <span className="brand-divider">|</span>
          <span className="brand-subtitle">Mesas de Ayuda</span>
        </div>

        {/* Lista de Navegación (Abierta a extensiones gracias a SOLID) */}
        <ul className="navbar-menu">
          {TRONEX_NAV_LINKS.map((link) => (
            <NavItem
              key={link.id}
              item={link}
              isActive={activeTab === link.id}
              onClick={setActiveTab}
            />
          ))}
        </ul>
      </div>
    </nav>
  );
}