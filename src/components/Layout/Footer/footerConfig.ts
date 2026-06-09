export interface FooterLink {
  label: string;
  url: string;
}

export interface FooterSection {
  title: string;
  links?: FooterLink[];
  content?: string[]; // Para texto plano como direcciones o teléfonos
}

export const TRONEX_FOOTER_DATA = {
  companyName: 'TRONEX S.A.S.',
  copyrightYear: new Date().getFullYear(),
  sections: [
    {
      title: 'Mesas de Ayuda',
      links: [
        { label: 'Casos RECOPILA', url: '#recopila' },
        { label: 'Clasificación de Tickets', url: '#ticket' }
      ]
    },
    {
      title: 'Soporte Corporativo',
      content: [
        'Línea de atención interna',
        'Soporte Técnico TI',
        'Medellín, Colombia'
      ]
    }
  ] as FooterSection[]
};