// src/hooks/useClickUpTasks.ts
import { useState, useEffect, useMemo } from 'react';
import { clickUpService } from '../services/clickupService';
import { getCustomFieldValue } from '../../../utils/formatters';
import type { ClickUpTask } from '../../../interfaces';

export function useClickUpTasks(token: string | undefined, listId: string | undefined, emailFieldId: string) {
  const [tasks, setTasks] = useState<ClickUpTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Este estado guardará el correo que SÓLO se aplica al hacer click en "Buscar"
  const [appliedFilter, setAppliedFilter] = useState('');

  useEffect(() => {
    if (!token || !listId) {
      setError('Faltan las credenciales de ClickUp en el archivo .env');
      setLoading(false);
      return;
    }

    const fetchTasks = async () => {
      try {
        setLoading(true);
        const data = await clickUpService.getTasks(listId, token);
        setTasks(data);
      } catch (err: any) {
        setError(err.message || 'Ocurrió un error inesperado');
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, [token, listId]);

  //useMemo ahora solo escucha a 'appliedFilter', no al input directo
  const filteredTasks = useMemo(() => {
    if (!appliedFilter.trim()) return [];
    return tasks.filter((task) => {
      const emailValue = getCustomFieldValue(task, emailFieldId).toLowerCase();
      return emailValue.includes(appliedFilter.toLowerCase().trim());
    });
  }, [tasks, appliedFilter, emailFieldId]);

  return { 
    filteredTasks, 
    loading, 
    error, 
    appliedFilter, 
    setAppliedFilter 
  };
}