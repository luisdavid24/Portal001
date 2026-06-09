// src/components/TaskCard.tsx
import type { ClickUpTask } from '../../../interfaces';
import { formatDate, getCustomFieldValue } from '../../../utils/formatters';
import { TaskComments } from './TaskComments';
import { TaskAttachmentUpload } from './TaskAttachmentUpload'; // <-- Nuevo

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
        <div className="meta-row-full"><span className="meta-label">Fecha de Inicio</span><span className="meta-value">{formatDate(task.start_date)}</span></div>
        <div className="meta-row-full"><span className="meta-label">Correo Electrónico</span><span className="meta-value code-style">{getCustomFieldValue(task, EMAIL_FIELD_ID)}</span></div>
        <div className="meta-row-full"><span className="meta-label">Teléfono de Contacto</span><span className="meta-value code-style">{getCustomFieldValue(task, '26a820d8-f794-4c38-9100-a6e13da17459')}</span></div>
        <div className="meta-row-full highlight-row"><span className="meta-label">Nombre Completo</span><span className="meta-value font-bold">{getCustomFieldValue(task, '28f73905-6ec5-4798-a116-a73fa1221b60')}</span></div>
      </div>

      {/* --- Integración de la nueva funcionalidad --- */}
      <TaskAttachmentUpload taskId={task.id} token={token} />
      
      <TaskComments taskId={task.id} token={token} />
    </div>
  );
}