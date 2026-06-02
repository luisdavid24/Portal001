import { useClickUpTasks } from './hooks/useClickUpTasks';
import { TaskCard } from './components/TaskCard';
import './ClickUpTasksModule.css';

const EMAIL_FIELD_ID = 'c15cb418-3a80-4e4f-bd21-57c8bc3ca5c2';

export default function ClickUpTasksModule() {
  const token = import.meta.env.VITE_CLICKUP_TOKEN;
  const listId = import.meta.env.VITE_CLICKUP_LIST_ID;

  const { filteredTasks, loading, error, emailFilter, setEmailFilter } = useClickUpTasks(token, listId, EMAIL_FIELD_ID);

  if (loading) return <div className="loading">Cargando datos desde ClickUp...</div>;
  if (error) return <div className="error">⚠️ Error: {error}</div>;

  // Verificamos si el usuario ha escrito algo en el input (quitando espacios vacíos)
  const isSearching = emailFilter.trim() !== '';

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h2 className="text-primary">Control de Operaciones</h2>
        <p className="dashboard-subtitle">Información consolidada de tareas</p>
      </header>
      
      <div className="search-container">
        <input
          type="text" placeholder="🔍 Filtrar por correo electrónico..."
          value={emailFilter} onChange={(e) => setEmailFilter(e.target.value)}
          className="search-input"
        />
        {emailFilter && (
          <button className="btn-clear-search" onClick={() => setEmailFilter('')}>
            Limpiar
          </button>
        )}
      </div>

      {/* Estructura condicional:
        1. Si NO está buscando, podemos mostrar un mensaje invitando a buscar (o dejarlo en blanco).
        2. Si SÍ está buscando y no hay resultados, muestra el mensaje de "No se encontraron tareas".
        3. Si SÍ está buscando y hay resultados, renderiza las tarjetas.
      */}
      {!isSearching ? (
        <div className="search-prompt">
          <p>Introduce un correo electrónico para consultar las tareas asignadas.</p>
        </div>
      ) : filteredTasks.length === 0 ? (
        <div className="no-results">
          No se encontraron tareas con el correo electrónico: <strong>{emailFilter}</strong>
        </div>
      ) : (
        <div className="tasks-grid">
          {filteredTasks.map((task) => (
            <TaskCard key={task.id} task={task} token={token} />
          ))}
        </div>
      )}
    </div>
  );
}