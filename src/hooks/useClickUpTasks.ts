import { useState, useEffect, useMemo } from 'react';
import { clickUpService } from '../services/clickupService';
import { getCustomFieldValue } from '../utils/formatters';
import type { ClickUpTask } from '../interfaces';

export function useClickUpTasks(token: string | undefined, listId: string | undefined, emailFieldId: string) {
  const [tasks, setTasks] = useState<ClickUpTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [emailFilter, setEmailFilter] = useState('');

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

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const emailValue = getCustomFieldValue(task, emailFieldId).toLowerCase();
      return emailValue.includes(emailFilter.toLowerCase());
    });
  }, [tasks, emailFilter, emailFieldId]);

  return { filteredTasks, loading, error, emailFilter, setEmailFilter };
}