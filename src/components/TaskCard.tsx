import type { ClickUpTask } from '../interfaces';
import { formatDate, getCustomFieldValue } from '../utils/formatters';
import { TaskComments } from './TaskComments';

const EMAIL_FIELD_ID = 'c15cb418-3a80-4e4f-bd21-57c8bc3ca5c2';

export function TaskCard({ task, token }: { task: ClickUpTask; token: string | undefined }) {
  return (
    <div className="task-card-premium">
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

      <div className="info-list">
        <div className="meta-row-full"><span className="meta-label">Persona Asignada</span><span className="meta-value font-bold">{task.assignees?.map(a => a.username).join(', ') || 'Sin asignar'}</span></div>
        <div className="meta-row-full"><span className="meta-label">Fecha de Inicio</span><span className="meta-value">{formatDate(task.start_date)}</span></div>
        <div className="meta-row-full"><span className="meta-label">Fecha Primer Contacto</span><span className="meta-value">{getCustomFieldValue(task, 'bc726c1c-a8b0-4f08-aaa9-0319ec8fc06e')}</span></div>
        <div className="meta-row-full"><span className="meta-label">Fecha Límite</span><span className="meta-value font-bold">{formatDate(task.due_date)}</span></div>
        <div className="meta-row-full">
          <span className="meta-label">Prioridad</span>
          <span className="meta-value font-bold" style={{ color: task.priority ? task.priority.color : 'var(--color-gray)' }}>
            {task.priority ? task.priority.priority.toUpperCase() : 'BAJA'}
          </span>
        </div>
        <div className="meta-row-full"><span className="meta-label">Fecha de Actualización</span><span className="meta-value">{formatDate(task.date_updated)}</span></div>
        <div className="meta-row-full"><span className="meta-label">Área de Servicio</span><span className="meta-value">{getCustomFieldValue(task, '32dd72b8-3043-46a8-aaa7-be3134930d75')}</span></div>
        <div className="meta-row-full"><span className="meta-label">Servicios</span><span className="meta-value">{getCustomFieldValue(task, '8d4e52db-9794-4c38-9100-a6e13da17459')}</span></div>
        <div className="meta-row-full"><span className="meta-label">Motivo de Cierre</span><span className="meta-value">{getCustomFieldValue(task, 'e8416d98-31dd-4e23-9f0d-0ed7dcaf419a')}</span></div>
        <div className="meta-row-full"><span className="meta-label">Correo Electrónico</span><span className="meta-value code-style">{getCustomFieldValue(task, EMAIL_FIELD_ID)}</span></div>
        <div className="meta-row-full"><span className="meta-label">Teléfono de Contacto</span><span className="meta-value code-style">{getCustomFieldValue(task, '26a820d8-f794-4c38-9100-a6e13da17459')}</span></div>
        <div className="meta-row-full highlight-row"><span className="meta-label">Nombre Completo</span><span className="meta-value font-bold">{getCustomFieldValue(task, '28f73905-6ec5-4798-a116-a73fa1221b60')}</span></div>
      </div>

      <TaskComments taskId={task.id} token={token} />
    </div>
  );
}