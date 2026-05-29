import React, { useState } from 'react';
import { useClickUpComments } from '../hooks/useClickUpComments';

export function TaskComments({ taskId, token }: { taskId: string; token: string | undefined }) {
  const [isOpen, setIsOpen] = useState(false);
  const [newComment, setNewComment] = useState('');
  const { comments, loadingComments, submitting, addComment } = useClickUpComments(taskId, token, isOpen);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await addComment(newComment);
    if (success) setNewComment('');
    else alert("No se pudo agregar el comentario.");
  };

  return (
    <div className="comments-section">
      <button className="btn-toggle-comments" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? '▲ Ocultar Comentarios' : '▼ Ver Comentarios'}
      </button>

      {isOpen && (
        <div className="comments-body">
          <div className="comments-list">
            {loadingComments ? (
              <p className="comment-loading-text">Cargando comentarios...</p>
            ) : comments.length === 0 ? (
              <p className="comment-empty-text">No hay comentarios en esta tarea.</p>
            ) : (
              comments.map((comment) => (
                <div key={comment.id} className="comment-item">
                  <div className="comment-user-row">
                    <span className="comment-avatar" style={{ backgroundColor: comment.user.color || 'var(--color-gray)' }}>
                      {comment.user.initials}
                    </span>
                    <span className="comment-username">{comment.user.username}</span>
                    <span className="comment-date">
                      {new Date(parseInt(comment.date)).toLocaleDateString('es-CO', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                  <p className="comment-text">{comment.comment_text}</p>
                </div>
              ))
            )}
          </div>

          <form onSubmit={handleSubmit} className="comment-form">
            <input 
              type="text" placeholder="Escribe un comentario..." 
              value={newComment} onChange={(e) => setNewComment(e.target.value)}
              disabled={submitting} className="comment-input"
            />
            <button type="submit" disabled={submitting || !newComment.trim()} className="comment-submit-btn">
              {submitting ? '...' : 'Enviar'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}