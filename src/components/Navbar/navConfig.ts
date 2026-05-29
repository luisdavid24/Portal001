export interface NavLinkItem {
  id: string;
  label: string;
  path: string; // Útil si usas react-router-dom más adelante
}

export const TRONEX_NAV_LINKS: NavLinkItem[] = [
  {
    id: 'recopila',
    label: 'Recepción/Clasificación Casos RECOPILA',
    path: '/recopila'
  },
  {
    id: 'ticket',
    label: 'Recepción/Clasificación del Ticket',
    path: '/ticket'
  }
];