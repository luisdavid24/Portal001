import './Navbar.css';
import Logo from '../../../public/recopila-logo.png';

export default function Navbar() {
  return (
    <nav className="recopila-navbar">
      <div className="navbar-container">
        
        {/* Branding / Nuevo Logo de Recopila basado en URL externa */}
        <div className="navbar-brand-recopila">
          <img 
            src={Logo} 
            alt="Recopila Logo" 
            className="brand-logo-img"
          />
          <div className="brand-slogan">Reúne • Recolecta • Revive</div>
        </div>

      </div>
    </nav>
  );
}