import { useEffect, useState } from 'react';
import './ClickUpList.css';
// 1. Definimos la estructura de datos que nos interesa de ClickUp con TypeScript
interface ClickUpTask {
  id: string;
  name: string;
  description: string;
  status: {
    status: string;
    color: string;
  };
  creator: {
    username: string;
  };
  due_date: string;
  url: string;
}

export default function ClickUpList() {
  const [tasks, setTasks] = useState<ClickUpTask[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const token = import.meta.env.VITE_CLICKUP_TOKEN; 
  const listId = import.meta.env.VITE_CLICKUP_LIST_ID;

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true);
        // Petición a la API pública de ClickUp (v2)
        const response = await fetch(`https://api.clickup.com/api/v2/list/${listId}/task`, {
          method: 'GET',
          headers: {
            'Authorization': token,
            'Content-Type': 'application/json'
          }
        });

        if (!response.ok) {
          throw new Error(`Error al consultar ClickUp: ${response.statusText}`);
        }

        const data = await response.json();
        setTasks(data.tasks || []);
      } catch (err: any) {
        setError(err.message || 'Ocurrió un error inesperado');
      } finally {
        setLoading(false);
      }
    };

    if (token && listId) {
      fetchTasks();
    } else {
      setError('Faltan las credenciales de ClickUp en el archivo .env');
      setLoading(false);
    }
  }, [token, listId]);

  // Formateador de fecha rápido para el due_date (ClickUp devuelve timestamps en milisegundos)
  const formatDate = (timestamp: string) => {
    if (!timestamp) return 'Sin fecha límite';
    const date = new Date(parseInt(timestamp));
    return date.toLocaleDateString();
  };

  if (loading) return <div className="loading">Cargando tareas desde ClickUp...</div>;
  if (error) return <div className="error">⚠️ Error: {error}</div>;

  return (
    <div>
      <h2 style={{ textAlign: 'center', margin: '20px 0' }} className="text-primary">
        Dashboard de Tareas ClickUp
      </h2>
      
      <div className="tasks-grid">
        {tasks.map((task) => (
          <div key={task.id} className="task-card">
            
            <div className="task-header">
              <h3 className="task-title">{task.name}</h3>
              <span 
                className="task-status"
                style={{ borderColor: task.status.color, color: task.status.color }}
              >
                {task.status.status}
              </span>
            </div>

            <p className="task-description">
              {task.description 
                ? (task.description.substring(0, 120) + (task.description.length > 120 ? '...' : ''))
                : 'Sin descripción.'}
            </p>

            <div className="task-footer">
              <div className="task-meta">
                <strong>Creado por:</strong> {task.creator?.username || 'N/A'}
              </div>
              <div className="task-meta">
                <strong>Vence:</strong> {formatDate(task.due_date)}
              </div>
              <div className="task-meta" style={{ marginTop: '10px' }}>
                <a 
                  href={task.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ color: 'var(--color-primary)', fontWeight: 'bold', textDecoration: 'none' }}
                >
                  Ver en ClickUp →
                </a>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}