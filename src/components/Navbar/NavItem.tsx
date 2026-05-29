import type { NavLinkItem } from './navConfig';

interface NavItemProps {
  item: NavLinkItem;
  isActive: boolean;
  onClick: (id: string) => void;
}

export function NavItem({ item, isActive, onClick }: NavItemProps) {
  return (
    <li>
      <button
        className={`nav-link-btn ${isActive ? 'active' : ''}`}
        onClick={() => onClick(item.id)}
        type="button"
      >
        {item.label}
      </button>
    </li>
  );
}