import type { CustomField, ClickUpTask } from '../interfaces';

export const formatDate = (timestamp: string | null | undefined): string => {
  if (!timestamp) return '—';
  const date = new Date(parseInt(timestamp));
  return date.toLocaleDateString('es-CO', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

// Cumplimiento de Open/Closed Principle (OCP): Mapeador extensible de estrategias
const fieldFormatters: Record<string, (value: any) => string> = {
  array: (val) => val.map((v: any) => v.name || v).join(', '),
  object: (val) => val.name || JSON.stringify(val),
  date: (val) => (!isNaN(Number(val)) ? formatDate(val.toString()) : String(val))
};

export const getCustomFieldValue = (task: ClickUpTask, fieldId: string): string => {
  const field = task.custom_fields?.find(f => f.id === fieldId);
  if (!field || field.value === undefined || field.value === null) return '—';

  const formatter = fieldFormatters[Array.isArray(field.value) ? 'array' : typeof field.value === 'object' ? 'object' : field.type];
  return formatter ? formatter(field.value) : String(field.value);
};