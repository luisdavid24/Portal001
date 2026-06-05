import { TRONEX_FOOTER_DATA } from './footerConfig';
import { FooterColumn } from './FooterColumn';
import './Footer.css';
import Logo from '../../../public/recopila-logo.png';

export default function Footer() {
  const { companyName, copyrightYear, sections } = TRONEX_FOOTER_DATA;

  return (
    <footer className="recopila-footer">
      
      {/* Botón de Acción Destacado - Solicitud de Servicios */}
      <div className="footer-cta-container">
        <a 
          href="https://forms.clickup.com/90132307382/f/2ky4vqdp-23613/1BTBY7BWS39FIMI4L1" 
          target="_blank" 
          rel="noopener noreferrer"
          className="btn-footer-cta"
        >
          📋 Solicitud de servicios o productos a RECOPILA
        </a>
      </div>

      <div className="footer-container">
        
        {/* Bloque Izquierdo: Dinámico (Ej: Contáctanos) */}
        <div className="footer-grid-sections">
          {sections.slice(0, 1).map((section, index) => (
            <FooterColumn key={index} section={section} />
          ))}
        </div>

        {/* Bloque Central: Logo Corporativo e Identidad Visual */}
        <div className="footer-brand-center">
          <div className="brand-slogan">Reúne • Recolecta • Revive</div>
          <div className="brand-logo-text">
            <img 
              src={Logo} 
              alt="Recopila Logo" 
              className="brand-logo-img"
            />
          </div>
          
          {/* Iconos de Redes Sociales con Enlaces Activos */}
          <div className="footer-socials">
            <a 
              href="https://www.facebook.com/RecopilaColombia/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-icon"
              title="Facebook"
            >
              f
            </a>
            <a 
              href="https://www.instagram.com/recopilaColombia" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-icon"
              title="Instagram"
            >
              📷
            </a>
            <a 
              href="https://api.whatsapp.com/send?phone=573146485240&text=Hola,%20quiero%20saber%20m%C3%A1s%20sobre%20Recopila" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="social-icon"
              title="WhatsApp"
            >
              💬
            </a>
          </div>
        </div>

        {/* Bloque Derecho: Dinámico (Ej: Navega) */}
        <div className="footer-grid-sections">
          {sections.slice(1).map((section, index) => (
            <FooterColumn key={index} section={section} />
          ))}
        </div>

      </div>

      {/* Barra Inferior Corp: Fondo Verde Sólido */}
      <div className="footer-bottom-bar">
        <div className="footer-bottom-container">
          <p>Todos los derechos reservados &copy; {copyrightYear} {companyName.toUpperCase()}</p>
          <p className="footer-version">v1.2.0</p>
        </div>
      </div>
    </footer>
  );
}