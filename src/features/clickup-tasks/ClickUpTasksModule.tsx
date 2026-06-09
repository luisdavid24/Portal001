// src/ClickUpTasksModule.tsx
import React, { useState } from 'react';
import { useClickUpTasks } from './hooks/useClickUpTasks';
import { TaskCard } from './components/TaskCard';
import './ClickUpTasksModule.css';

const EMAIL_FIELD_ID = 'c15cb418-3a80-4e4f-bd21-57c8bc3ca5c2';

export default function ClickUpTasksModule() {
  const token = import.meta.env.VITE_CLICKUP_TOKEN;
  const listId = import.meta.env.VITE_CLICKUP_LIST_ID;

  const [inputValue, setInputValue] = useState('');

  const { 
    filteredTasks, 
    loading, 
    error, 
    appliedFilter, 
    setAppliedFilter 
  } = useClickUpTasks(token, listId, EMAIL_FIELD_ID);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setAppliedFilter(inputValue); 
  };

  const handleClear = () => {
    setInputValue('');
    setAppliedFilter(''); 
  };

  // Estado con animación de carga (Spinner Orgánico)
  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p className="loading-text">Consultando datos en ClickUp...</p>
      </div>
    );
  }

  // Estado con animación de error (Shake dinámico)
  if (error) {
    return (
      <div className="error-container">
        <div className="error-card">
          <div className="error-icon">⚠️</div>
          <h3 className="error-title">Hubo un problema</h3>
          <button className="btn-search" onClick={() => window.location.reload()}>
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  const isSearching = appliedFilter.trim() !== '';

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h2 className="text-primary">Casos RECOPILA</h2>
        <p className="dashboard-subtitle">Introduce tu correo electrónico en la barra de búsqueda para localizar tu ticket. Una vez dentro, podrás adjuntar documentos o añadir comentarios.</p>
      </header>
      
      <form onSubmit={handleSearch} className="search-container">
        <input
          type="text" 
          placeholder="🔍 Escribe un correo electrónico..."
          value={inputValue} 
          onChange={(e) => setInputValue(e.target.value)}
          className="search-input"
        />
        
        <button 
          type="submit" 
          className="btn-search"
          disabled={!inputValue.trim()}
        >
          Buscar
        </button>

        {inputValue && (
          <button type="button" className="btn-clear-search" onClick={handleClear}>
            Limpiar
          </button>
        )}
      </form>

      {!isSearching ? (
        <div className="search-prompt">
          <p>Introduce un correo electrónico y haz clic en <strong>Buscar</strong> para consultar las tareas asignadas.</p>
        </div>
      ) : filteredTasks.length === 0 ? (
        <div className="no-results">
          No se encontraron tareas con el correo electrónico: <strong>{appliedFilter}</strong>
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