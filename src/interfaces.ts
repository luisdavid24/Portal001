// src/interfaces.ts

export interface ClickUpUser {
  id: number;
  username: string;
  initials: string;
  profilePicture: string | null;
  color: string;
}

export interface CustomField {
  id: string;
  name: string;
  type: string;
  value?: any;
}

export interface ClickUpTask {
  id: string;
  name: string;
  description: string;
  status: {
    status: string;
    color: string;
  };
  assignees?: ClickUpUser[];
  start_date: string | null;
  due_date: string | null;
  date_updated: string;
  priority: {
    priority: string;
    color: string;
  } | null;
  url: string;
  custom_fields: CustomField[];
}

export interface Comment {
  id: string;
  comment_text: string;
  date: string;
  user: {
    username: string;
    initials: string;
    color: string;
    email?: string; // <-- Agregar si la API de ClickUp lo provee
  };
}