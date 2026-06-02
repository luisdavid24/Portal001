// src/components/Navbar/Navbar.tsx

import { TRONEX_NAV_LINKS } from './navConfig'; 
import { NavItem } from './NavItem';
import './Navbar.css';

interface NavbarProps {
  activeTab: string;
  onTabChange: (id: string) => void;
}

export default function Navbar({ activeTab, onTabChange }: NavbarProps) {
  return (
    <nav className="recopila-navbar">
      <div className="navbar-container">
        
        {/* Branding / Logo de Recopila basado en image_49939e.png */}
        <div className="navbar-brand-recopila">
          <div className="brand-slogan">Reúne • Recolecta • Revive</div>
          <div className="brand-logo-text">
            <span className="logo-reco">reco</span>
            <span className="logo-pila">pila<span className="logo-leaf">🍃</span></span>
          </div>
        </div>

        {/* Lista de Navegación */}
        <ul className="navbar-menu">
          {TRONEX_NAV_LINKS.map((link) => (
            <NavItem
              key={link.id}
              item={link}
              isActive={activeTab === link.id}
              onClick={onTabChange}
            />
          ))}
        </ul>
      </div>
    </nav>
  );
}