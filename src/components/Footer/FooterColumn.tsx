import type { FooterSection } from './footerConfig';

interface FooterColumnProps {
  section: FooterSection;
}

export function FooterColumn({ section }: FooterColumnProps) {
  return (
    <div className="footer-column">
      <h4 className="footer-column-title">{section.title}</h4>
      
      {/* Si la sección tiene enlaces */}
      {section.links && (
        <ul className="footer-links-list">
          {section.links.map((link, index) => (
            <li key={index}>
              <a href={link.url} className="footer-link">
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}

      {/* Si la sección tiene texto informativo plano */}
      {section.content && (
        <ul className="footer-text-list">
          {section.content.map((text, index) => (
            <li key={index} className="footer-text-item">
              {text}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}