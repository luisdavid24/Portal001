// src/hooks/useClickUpComments.ts
import { useState, useEffect, useCallback } from 'react';
import { clickUpService } from '../services/clickupService';
import type { Comment } from '../../../interfaces';

// Credenciales de la cuenta autorizada para ver comentarios
const TARGET_USERNAME = 'FeedBack Clickup';
const TARGET_EMAIL = 'feedbackclickup@tronex.com';

export function useClickUpComments(taskId: string, token: string | undefined, isOpen: boolean) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loadingComments, setLoadingComments] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const fetchComments = useCallback(async () => {
    if (!token) return;
    setLoadingComments(true);
    try {
      const rawComments = await clickUpService.getComments(taskId, token);
      
      // Filtrar para dejar ÚNICAMENTE los comentarios que pertenezcan a la cuenta especificada
      const filteredComments = rawComments.filter((comment) => {
        if (!comment.user) return false;
        
        const matchUsername = comment.user.username === TARGET_USERNAME;
        // Se evalúa el email en caso de que la API de ClickUp lo exponga en el objeto user
        const matchEmail = (comment.user as any).email === TARGET_EMAIL; 

        return matchUsername || matchEmail;
      });

      // Ordenar cronológicamente (de más antiguo a más reciente)
      const sorted = [...filteredComments].sort((a, b) => parseInt(a.date) - parseInt(b.date));
      
      setComments(sorted);
    } catch (err) {
      console.error('Error al obtener o filtrar comentarios de ClickUp:', err);
    } finally {
      setLoadingComments(false);
    }
  }, [taskId, token]);

  useEffect(() => {
    if (isOpen) {
      fetchComments();
    }
  }, [isOpen, fetchComments]);

  const addComment = async (text: string) => {
    if (!text.trim() || !token) return false;
    setSubmitting(true);
    try {
      const success = await clickUpService.addComment(taskId, text, token);
      if (success) {
        await fetchComments(); // Recargar y refiltrar la lista tras añadir uno nuevo
      }
      return success;
    } catch (err) {
      console.error('Error al agregar comentario:', err);
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  return { 
    comments, 
    loadingComments, 
    submitting, 
    addComment 
  };
}