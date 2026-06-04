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

  if (loading) return <div className="loading">Cargando datos desde ClickUp...</div>;
  if (error) return <div className="error">⚠️ Error: {error}</div>;

  const isSearching = appliedFilter.trim() !== '';

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h2 className="text-primary">Control de Operaciones</h2>
        <p className="dashboard-subtitle">Información consolidada de tareas</p>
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