import type { ClickUpTask } from '../../../interfaces';
import { formatDate, getCustomFieldValue } from '../../../utils/formatters';
import { TaskComments } from './TaskComments';

export function TicketCard({ task, token }: { task: ClickUpTask; token: string | undefined }) {
  return (
    <div className="task-card-premium">
      
      {/* Cabecera del Ticket */}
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
        <h3 className="task-title">
          <small style={{ color: 'var(--color-gray)', display: 'block', fontSize: '0.75rem' }}>
            ID: {task.id}
          </small>
          {task.name}
        </h3>
      </div>

      {/* Mapeo estructurado de todos los campos solicitados */}
      <div className="info-list">
        
        <div className="meta-row-full highlight-row">
          <span className="meta-label">Nombre Completo</span>
          <span className="meta-value font-bold">{getCustomFieldValue(task, '28f73905-6ec5-4798-a116-a73fa1221b60')}</span>
        </div>

        <div className="meta-row-full">
          <span className="meta-label">Persona Asignada</span>
          <span className="meta-value font-bold">
            {task.assignees && task.assignees.length > 0 
              ? task.assignees.map(a => a.username).join(', ') 
              : 'Sin asignar'}
          </span>
        </div>

        <div className="meta-row-full">
          <span className="meta-label">Empresa</span>
          <span className="meta-value">{getCustomFieldValue(task, 'f3bccdb2-a456-4824-bd74-1585da6b41ee')}</span>
        </div>

        <div className="meta-row-full">
          <span className="meta-label">Correo Electrónico</span>
          <span className="meta-value code-style">{getCustomFieldValue(task, 'c15cb418-3a80-4e4f-bd21-57c8bc3ca5c2')}</span>
        </div>

        <div className="meta-row-full">
          <span className="meta-label">Teléfono de Contacto</span>
          <span className="meta-value code-style">{getCustomFieldValue(task, '26a820d8-f794-4c38-9100-a6e13da17459')}</span>
        </div>

        <div className="meta-row-full">
          <span className="meta-label">Categorización New</span>
          <span className="meta-value">{getCustomFieldValue(task, '8cb2a318-0588-4211-b984-35531fb935f2')}</span>
        </div>

        <div className="meta-row-full">
          <span className="meta-label">Categorización</span>
          <span className="meta-value">{getCustomFieldValue(task, '6daf066a-a51a-44ed-953c-368045551817')}</span>
        </div>

        <div className="meta-row-full">
          <span className="meta-label">Área de Atención</span>
          <span className="meta-value">{getCustomFieldValue(task, 'f4221e46-cd95-4b49-aa2f-5cc4ff40e007')}</span>
        </div>

        <div className="meta-row-full">
          <span className="meta-label">Subservicios</span>
          <span className="meta-value">{getCustomFieldValue(task, '1e30aac9-6117-432e-8783-a7a6bb112f94')}</span>
        </div>

        <div className="meta-row-full">
          <span className="meta-label">Tipo de Actividad</span>
          <span className="meta-value">{getCustomFieldValue(task, '56f341f6-8bd2-4a74-b79a-2bb81c7417e2')}</span>
        </div>

        <div className="meta-row-full">
          <span className="meta-label">ANS</span>
          <span className="meta-value font-bold" style={{ color: 'var(--color-primary)' }}>
            {getCustomFieldValue(task, 'ea6731c4-a2cf-4c27-942c-b1391f1fc494')}
          </span>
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

        {/* Bloque de Fechas */}
        <div className="meta-row-full"><span className="meta-label">Fecha de Inicio</span><span className="meta-value">{formatDate(task.start_date)}</span></div>
        <div className="meta-row-full"><span className="meta-label">Fecha Límite</span><span className="meta-value font-bold">{formatDate(task.due_date)}</span></div>
        <div className="meta-row-full"><span className="meta-label">Fecha de Cierre</span><span className="meta-value">{formatDate(task.date_updated)}</span></div>

        {/* Archivos Adjuntos */}
        <div className="meta-row-full">
          <span className="meta-label">Adjuntos/Capturas</span>
          <span className="meta-value">{getCustomFieldValue(task, 'efa52c13-d745-4ffd-b7b9-5b6999979b56')}</span>
        </div>

        {/* Descripciones de bloque completo */}
        <div className="meta-row-full" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '4px' }}>
          <span className="meta-label">Descripción del problema:</span>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-dark)', width: '100%' }}>
            {getCustomFieldValue(task, 'e77e812f-1f3d-44c1-816b-d484f280e68f')}
          </p>
        </div>

        <div className="meta-row-full" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '4px' }}>
          <span className="meta-label">Observaciones:</span>
          <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-gray)', width: '100%' }}>
            {getCustomFieldValue(task, 'e2c53788-eff3-496e-a321-8f538ccf8798')}
          </p>
        </div>

      </div>

      {/* Inyección reutilizable de la misma sección de comentarios (Open/Closed Principle) */}
      <TaskComments taskId={task.id} token={token} />

    </div>
  );
}