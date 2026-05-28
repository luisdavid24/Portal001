import { useEffect, useState } from 'react';

// 1. Tipado completo para soportar campos nativos y personalizados de ClickUp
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
        // Incluimos include_markdown_description=false para optimizar la carga si no se requiere la descripción completa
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

  // Formateador centralizado para marcas de tiempo de ClickUp (milisegundos)
  const formatDate = (timestamp: string | null | undefined) => {
    if (!timestamp) return 'No definida';
    const date = new Date(parseInt(timestamp));
    return date.toLocaleDateString('es-CO', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Helper para extraer y renderizar el valor de los campos personalizados según su ID y tipo
  const getCustomFieldValue = (task: ClickUpTask, fieldId: string): string => {
    const field = task.custom_fields?.find(f => f.id === fieldId);
    if (!field || field.value === undefined || field.value === null) return 'No registrado';

    // Manejo especial según el tipo de campo personalizado de ClickUp
    if (Array.isArray(field.value)) {
      // Campos de selección múltiple o etiquetas de ClickUp
      return field.value.map((val: any) => val.name || val).join(', ');
    }
    
    if (typeof field.value === 'object') {
      // Campos de selección única (Dropdown)
      return field.value.name || JSON.stringify(field.value);
    }

    // Si es un campo de fecha personalizado devuelve un timestamp numérico/string
    if (field.type === 'date' && !isNaN(Number(field.value))) {
      return formatDate(field.value.toString());
    }

    return String(field.value);
  };

  if (loading) return <div className="loading">Cargando datos desde ClickUp...</div>;
  if (error) return <div className="error">⚠️ Error: {error}</div>;

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ textAlign: 'center', margin: '20px 0 40px 0' }} className="text-primary">
        Seguimiento de Tareas Operativas
      </h2>
      
      <div className="tasks-grid">
        {tasks.map((task) => (
          <div key={task.id} className="task-card">
            
            {/* Header: Nombre y Estado */}
            <div className="task-header">
              <h3 className="task-title">{task.name}</h3>
              <span 
                className="task-status"
                style={{ borderColor: task.status.color, color: task.status.color }}
              >
                {task.status.status}
              </span>
            </div>

            {/* Cuerpo de la tarjeta: Información del Proceso */}
            <div className="task-body">
              
              {/* Campos Nativos Relevantes */}
              <div className="meta-row">
                <span className="meta-label">Asignado a:</span>
                <span className="meta-value font-highlight">
                  {task.assignees && task.assignees.length > 0 
                    ? task.assignees.map(a => a.username).join(', ') 
                    : 'Sin asignar'}
                </span>
              </div>

              <div className="meta-row">
                <span className="meta-label">Prioridad:</span>
                <span 
                  className="meta-value" 
                  style={{ 
                    color: task.priority ? task.priority.color : 'var(--color-gray)',
                    fontWeight: task.priority ? 'bold' : 'normal' 
                  }}
                >
                  {task.priority ? task.priority.priority.toUpperCase() : 'Sin prioridad'}
                </span>
              </div>

              <div className="meta-grid">
                <div className="meta-row">
                  <span className="meta-label">F. Inicio:</span>
                  <span className="meta-value">{formatDate(task.start_date)}</span>
                </div>
                <div className="meta-row">
                  <span className="meta-label">F. Límite:</span>
                  <span className="meta-value">{formatDate(task.due_date)}</span>
                </div>
              </div>

              {/* Sección de Datos de Contacto Recopilados */}
              <div className="section-divider">Datos de Contacto</div>
              
              <div className="meta-row">
                <span className="meta-label">Nombre Completo:</span>
                <span className="meta-value font-highlight">
                  {getCustomFieldValue(task, '28f73905-6ec5-4798-a116-a73fa1221b60')}
                </span>
              </div>

              <div className="meta-row">
                <span className="meta-label">Correo:</span>
                <span className="meta-value">
                  {getCustomFieldValue(task, 'c15cb418-3a80-4e4f-bd21-57c8bc3ca5c2')}
                </span>
              </div>

              <div className="meta-row">
                <span className="meta-label">Teléfono:</span>
                <span className="meta-value">
                  {getCustomFieldValue(task, '26a820d8-f794-4c38-9100-a6e13da17459')}
                </span>
              </div>

              {/* Sección de Clasificación y Gestión */}
              <div className="section-divider">Gestión e Historial</div>

              <div className="meta-row">
                <span className="meta-label">Área de Servicio:</span>
                <span className="meta-value">
                  {getCustomFieldValue(task, '32dd72b8-3043-46a8-aaa7-be3134930d75')}
                </span>
              </div>

              <div className="meta-row">
                <span className="meta-label">Servicios:</span>
                <span className="meta-value">
                  {getCustomFieldValue(task, '8d4e52db-9794-4c38-9100-a6e13da17459')}
                </span>
              </div>

              <div className="meta-grid">
                <div className="meta-row">
                  <span className="meta-label">Primer Contacto:</span>
                  <span className="meta-value">
                    {getCustomFieldValue(task, 'bc726c1c-a8b0-4f08-aaa9-0319ec8fc06e')}
                  </span>
                </div>
                <div className="meta-row">
                  <span className="meta-label">Motivo Cierre:</span>
                  <span className="meta-value">
                    {getCustomFieldValue(task, 'e8416d98-31dd-4e23-9f0d-0ed7dcaf419a')}
                  </span>
                </div>
              </div>

            </div>

            {/* Footer de la tarjeta */}
            <div className="task-footer">
              <div className="task-meta">
                <strong>Última actualización:</strong> {formatDate(task.date_updated)}
              </div>
              <div className="task-meta" style={{ marginTop: '12px', textAlign: 'right' }}>
                <a 
                  href={task.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="task-link"
                >
                  Abrir en ClickUp →
                </a>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}