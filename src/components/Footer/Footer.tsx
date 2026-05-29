import { TRONEX_FOOTER_DATA } from './footerConfig';
import { FooterColumn } from './FooterColumn';
import './Footer.css';

export default function Footer() {
  const { companyName, copyrightYear, sections } = TRONEX_FOOTER_DATA;

  return (
    <footer className="tronex-footer">
      <div className="footer-container">
        
        {/* Bloque de Identidad de Marca */}
        <div className="footer-brand-section">
          <h3 className="footer-brand-title">
            TRONEX <span className="text-primary">.</span>
          </h3>
          <p className="footer-brand-desc">
            Plataforma centralizada para la gestión, control y clasificación de operaciones logísticas y de soporte.
          </p>
        </div>

        {/* Bloques Dinámicos (Inyección de dependencias de configuración - SOLID) */}
        <div className="footer-grid-sections">
          {sections.map((section, index) => (
            <FooterColumn key={index} section={section} />
          ))}
        </div>

      </div>

      {/* Barra Inferior de Copyright */}
      <div className="footer-bottom-bar">
        <div className="footer-bottom-container">
          <p>&copy; {copyrightYear} {companyName}. Todos los derechos reservados.</p>
          <p className="footer-version">v1.2.0</p>
        </div>
      </div>
    </footer>
  );
}