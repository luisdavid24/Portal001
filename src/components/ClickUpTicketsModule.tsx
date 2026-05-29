import { useClickUpTickets } from '../hooks/useClickUpTickets';
import { TicketCard } from './TicketCard';

export default function ClickUpTicketsModule() {
  const token = import.meta.env.VITE_CLICKUP_TOKEN;
  const listId2 = import.meta.env.VITE_CLICKUP_LIST_ID2;

  const { filteredTickets, loading, error, emailFilter, setEmailFilter } = useClickUpTickets(token, listId2);

  if (loading) return <div className="loading">Cargando Tickets desde TRONEX...</div>;
  if (error) return <div className="error">⚠️ Error: {error}</div>;

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h2 className="text-primary">Clasificación del Ticket</h2>
        <p className="dashboard-subtitle">Gestión e incidencias de soporte interno TRONEX</p>
      </header>
      
      <div className="search-container">
        <input
          type="text"
          placeholder="🔍 Filtrar por correo del ticket..."
          value={emailFilter}
          onChange={(e) => setEmailFilter(e.target.value)}
          className="search-input"
        />
        {emailFilter && (
          <button className="btn-clear-search" onClick={() => setEmailFilter('')}>
            Limpiar
          </button>
        )}
      </div>

      {filteredTickets.length === 0 ? (
        <div className="no-results">
          No se encontraron tickets con el correo: <strong>{emailFilter}</strong>
        </div>
      ) : (
        <div className="tasks-grid">
          {filteredTickets.map((ticket) => (
            <TicketCard key={ticket.id} task={ticket} token={token} />
          ))}
        </div>
      )}
    </div>
  );
}