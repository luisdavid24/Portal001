import { useState, useEffect, useMemo } from 'react';
import { clickUpService } from '../services/clickupService';
import { getCustomFieldValue } from '../../../utils/formatters';
import type { ClickUpTask } from '../../../interfaces';

const EMAIL_FIELD_ID = 'c15cb418-3a80-4e4f-bd21-57c8bc3ca5c2';

export function useClickUpTickets(token: string | undefined, listId2: string | undefined) {
  const [tasks, setTasks] = useState<ClickUpTask[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [emailFilter, setEmailFilter] = useState('');

  useEffect(() => {
    if (!token || !listId2) {
      setError('Faltan las credenciales de la Mesa de Tickets en el archivo .env (LIST_ID2)');
      setLoading(false);
      return;
    }

    const fetchTickets = async () => {
      try {
        setLoading(true);
        const data = await clickUpService.getTasks(listId2, token);
        setTasks(data);
      } catch (err: any) {
        setError(err.message || 'Ocurrió un error inesperado al cargar la Mesa de Tickets');
      } finally {
        setLoading(false);
      }
    };

    fetchTickets();
  }, [token, listId2]);

  const filteredTickets = useMemo(() => {
    return tasks.filter((task) => {
      const emailValue = getCustomFieldValue(task, EMAIL_FIELD_ID).toLowerCase();
      return emailValue.includes(emailFilter.toLowerCase());
    });
  }, [tasks, emailFilter]);

  return { filteredTickets, loading, error, emailFilter, setEmailFilter };
}