import { useState, useEffect, useCallback } from 'react';
import { clickUpService } from '../services/clickupService';
import type { Comment } from '../../../interfaces';

export function useClickUpComments(taskId: string, token: string | undefined, isOpen: boolean) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loadingComments, setLoadingComments] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const fetchComments = useCallback(async () => {
    if (!token) return;
    setLoadingComments(true);
    try {
      const rawComments = await clickUpService.getComments(taskId, token);
      const sorted = [...rawComments].sort((a, b) => parseInt(a.date) - parseInt(b.date));
      setComments(sorted);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingComments(false);
    }
  }, [taskId, token]);

  useEffect(() => {
    if (isOpen) fetchComments();
  }, [isOpen, fetchComments]);

  const addComment = async (text: string) => {
    if (!text.trim() || !token) return false;
    setSubmitting(true);
    try {
      const success = await clickUpService.addComment(taskId, text, token);
      if (success) await fetchComments();
      return success;
    } catch (err) {
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  return { comments, loadingComments, submitting, addComment };
}