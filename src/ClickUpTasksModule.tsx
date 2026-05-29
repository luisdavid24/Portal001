import { useEffect, useState } from 'react';
import './ClickUpTasksModule.css';

interface ClickUpUser {
  id: number;
  username: string;
  initials: string;
  profilePicture: string | null;
  color: string;
}

interface CustomField {
  id: string;
  name: string;
  type: string;
  value?: any;
}

interface ClickUpTask {
  id: string;
  name: string;
  description: string;
  status: {
    status: string;
    color: string;
  };
  assignees?: ClickUpUser[];
  start_date: string | null;
  due_date: string | null;
  date_updated: string;
  priority: {
    priority: string;
    color: string;
  } | null;
  url: string;
  custom_fields: CustomField[];
}

interface Comment {
  id: string;
  comment_text: string;
  date: string;
  user: {
    username: string;
    initials: string;
    color: string;
  };
}

// ID constante del campo personalizado de correo electrónico
const EMAIL_FIELD_ID = 'c15cb418-3a80-4e4f-bd21-57c8bc3ca5c2';

export default function ClickUpTasksModule() {
  const [tasks, setTasks] = useState<ClickUpTask[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  
  // 1. Nuevo estado para el término de búsqueda
  const [emailFilter, setEmailFilter] = useState<string>('');

  const token = import.meta.env.VITE_CLICKUP_TOKEN; 
  const listId = import.meta.env.VITE_CLICKUP_LIST_ID;

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `https://api.clickup.com/api/v2/list/${listId}/task?include_closed=true`,
          {
            method: 'GET',
            headers: {
              'Authorization': token,
              'Content-Type': 'application/json'
            }
          }
        );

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

  const formatDate = (timestamp: string | null | undefined) => {
    if (!timestamp) return '—';
    const date = new Date(parseInt(timestamp));
    return date.toLocaleDateString('es-CO', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getCustomFieldValue = (task: ClickUpTask, fieldId: string): string => {
    const field = task.custom_fields?.find(f => f.id === fieldId);
    if (!field || field.value === undefined || field.value === null) return '—';

    if (Array.isArray(field.value)) {
      return field.value.map((val: any) => val.name || val).join(', ');
    }
    if (typeof field.value === 'object') {
      return field.value.name || JSON.stringify(field.value);
    }
    if (field.type === 'date' && !isNaN(Number(field.value))) {
      return formatDate(field.value.toString());
    }
    return String(field.value);
  };

  // 2. Lógica de filtrado en tiempo real
  const filteredTasks = tasks.filter((task) => {
    const emailValue = getCustomFieldValue(task, EMAIL_FIELD_ID).toLowerCase();
    return emailValue.includes(emailFilter.toLowerCase());
  });

  if (loading) return <div className="loading">Cargando datos desde ClickUp...</div>;
  if (error) return <div className="error">⚠️ Error: {error}</div>;

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h2 className="text-primary">Control de Operaciones</h2>
        <p className="dashboard-subtitle">Información consolidada de tareas</p>
      </header>
      
      {/* 3. Input de búsqueda añadido */}
      <div className="search-container">
        <input
          type="text"
          placeholder="🔍 Filtrar por correo electrónico..."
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

      {/* 4. Renderizado condicional si no hay resultados */}
      {filteredTasks.length === 0 ? (
        <div className="no-results">
          No se encontraron tareas con el correo electrónico: <strong>{emailFilter}</strong>
        </div>
      ) : (
        <div className="tasks-grid">
          {filteredTasks.map((task) => (
            <div key={task.id} className="task-card-premium">
              
              {/* Cabecera de la Tarjeta */}
              <div className="card-top">
                <span 
                  className="badge-status"
                  style={{ 
                    backgroundColor: `${task.status.color}15`, 
                    color: task.status.color, 
                    borderColor: `${task.status.color}40` 
                  }}
                >
                  {task.status.status}
                </span>
                <h3 className="task-title">{task.name}</h3>
              </div>

              {/* Listado de información */}
              <div className="info-list">
                <div className="meta-row-full">
                  <span className="meta-label">Persona Asignada</span>
                  <span className="meta-value font-bold">
                    {task.assignees && task.assignees.length > 0 
                      ? task.assignees.map(a => a.username).join(', ') 
                      : 'Sin asignar'}
                  </span>
                </div>

                <div className="meta-row-full">
                  <span className="meta-label">Fecha de Inicio</span>
                  <span className="meta-value">{formatDate(task.start_date)}</span>
                </div>

                <div className="meta-row-full">
                  <span className="meta-label">Fecha Primer Contacto</span>
                  <span className="meta-value">{getCustomFieldValue(task, 'bc726c1c-a8b0-4f08-aaa9-0319ec8fc06e')}</span>
                </div>

                <div className="meta-row-full">
                  <span className="meta-label">Fecha Límite</span>
                  <span className="meta-value font-bold">{formatDate(task.due_date)}</span>
                </div>

                <div className="meta-row-full">
                  <span className="meta-label">Prioridad</span>
                  <span 
                    className="meta-value font-bold" 
                    style={{ color: task.priority ? task.priority.color : 'var(--color-gray)' }}
                  >
                    {task.priority ? task.priority.priority.toUpperCase() : 'BAJA'}
                  </span>
                </div>

                <div className="meta-row-full">
                  <span className="meta-label">Fecha de Actualización</span>
                  <span className="meta-value">{formatDate(task.date_updated)}</span>
                </div>

                <div className="meta-row-full">
                  <span className="meta-label">Área de Servicio</span>
                  <span className="meta-value">{getCustomFieldValue(task, '32dd72b8-3043-46a8-aaa7-be3134930d75')}</span>
                </div>

                <div className="meta-row-full">
                  <span className="meta-label">Servicios</span>
                  <span className="meta-value">{getCustomFieldValue(task, '8d4e52db-9794-4c38-9100-a6e13da17459')}</span>
                </div>

                <div className="meta-row-full">
                  <span className="meta-label">Motivo de Cierre</span>
                  <span className="meta-value">{getCustomFieldValue(task, 'e8416d98-31dd-4e23-9f0d-0ed7dcaf419a')}</span>
                </div>

                <div className="meta-row-full">
                  <span className="meta-label">Correo Electrónico</span>
                  <span className="meta-value code-style">
                    {getCustomFieldValue(task, EMAIL_FIELD_ID)}
                  </span>
                </div>

                <div className="meta-row-full">
                  <span className="meta-label">Teléfono de Contacto</span>
                  <span className="meta-value code-style">
                    {getCustomFieldValue(task, '26a820d8-f794-4c38-9100-a6e13da17459')}
                  </span>
                </div>

                <div className="meta-row-full highlight-row">
                  <span className="meta-label">Nombre Completo</span>
                  <span className="meta-value font-bold">
                    {getCustomFieldValue(task, '28f73905-6ec5-4798-a116-a73fa1221b60')}
                  </span>
                </div>
              </div>

              {/* Nueva Sección de Comentarios */}
              <TaskComments taskId={task.id} token={token} />

            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function TaskComments({ taskId, token }: { taskId: string; token: string | undefined }) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [loadingComments, setLoadingComments] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const fetchComments = async () => {
    if (!token) return;
    setLoadingComments(true);
    try {
      const response = await fetch(`https://api.clickup.com/api/v2/task/${taskId}/comment`, {
        method: 'GET',
        headers: { 'Authorization': token }
      });
      if (response.ok) {
        const data = await response.json();
        const rawComments: Comment[] = data.comments || [];
        
        // ORDENAMIENTO AQUÍ: Ordena de menor timestamp (más viejo) a mayor (más nuevo)
        const sortedComments = rawComments.sort((a, b) => parseInt(a.date) - parseInt(b.date));
        
        setComments(sortedComments);
      }
    } catch (err) {
      console.error("Error cargando comentarios", err);
    } finally {
      setLoadingComments(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchComments();
    }
  }, [isOpen]);

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim() || !token) return;

    setSubmitting(true);
    try {
      const response = await fetch(`https://api.clickup.com/api/v2/task/${taskId}/comment`, {
        method: 'POST',
        headers: {
          'Authorization': token,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ comment_text: newComment })
      });

      if (response.ok) {
        setNewComment('');
        await fetchComments();
      } else {
        alert("No se pudo agregar el comentario en ClickUp.");
      }
    } catch (err) {
      console.error("Error al publicar comentario", err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="comments-section">
      <button 
        className="btn-toggle-comments" 
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? '▲ Ocultar Comentarios' : '▼ Ver Comentarios'}
      </button>

      {isOpen && (
        <div className="comments-body">
          <div className="comments-list">
            {loadingComments ? (
              <p className="comment-loading-text">Cargando comentarios...</p>
            ) : comments.length === 0 ? (
              <p className="comment-empty-text">No hay comentarios en esta tarea.</p>
            ) : (
              comments.map((comment) => (
                <div key={comment.id} className="comment-item">
                  <div className="comment-user-row">
                    <span 
                      className="comment-avatar" 
                      style={{ backgroundColor: comment.user.color || 'var(--color-gray)' }}
                    >
                      {comment.user.initials}
                    </span>
                    <span className="comment-username">{comment.user.username}</span>
                    <span className="comment-date">
                      {new Date(parseInt(comment.date)).toLocaleDateString('es-CO', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="comment-text">{comment.comment_text}</p>
                </div>
              ))
            )}
          </div>

          <form onSubmit={handleAddComment} className="comment-form">
            <input 
              type="text" 
              placeholder="Escribe un comentario..." 
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              disabled={submitting}
              className="comment-input"
            />
            <button 
              type="submit" 
              disabled={submitting || !newComment.trim()} 
              className="comment-submit-btn"
            >
              {submitting ? '...' : 'Enviar'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}