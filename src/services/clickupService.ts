import type { ClickUpTask, Comment } from '../interfaces'; 


const API_BASE_URL = 'https://api.clickup.com/api/v2';

export const clickUpService = {
  async getTasks(listId: string, token: string): Promise<ClickUpTask[]> {
    const response = await fetch(`${API_BASE_URL}/list/${listId}/task?include_closed=true`, {
      method: 'GET',
      headers: { 'Authorization': token, 'Content-Type': 'application/json' }
    });
    if (!response.ok) throw new Error(`Error en ClickUp: ${response.statusText}`);
    const data = await response.json();
    return data.tasks || [];
  },

  async getComments(taskId: string, token: string): Promise<Comment[]> {
    const response = await fetch(`${API_BASE_URL}/task/${taskId}/comment`, {
      method: 'GET',
      headers: { 'Authorization': token }
    });
    if (!response.ok) throw new Error('Error cargando comentarios');
    const data = await response.json();
    return data.comments || [];
  },

  async addComment(taskId: string, commentText: string, token: string): Promise<boolean> {
    const response = await fetch(`${API_BASE_URL}/task/${taskId}/comment`, {
      method: 'POST',
      headers: { 'Authorization': token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ comment_text: commentText })
    });
    return response.ok;
  }
};