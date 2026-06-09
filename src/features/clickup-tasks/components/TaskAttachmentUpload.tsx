import React, { useRef } from 'react';
import { useUploadAttachment } from '../hooks/useUploadAttachment';

interface TaskAttachmentUploadProps {
  taskId: string;
  token: string | undefined;
}

export function TaskAttachmentUpload({ taskId, token }: TaskAttachmentUploadProps) {
  const { uploadFile, uploading, uploadError, setUploadError } = useUploadAttachment(taskId, token);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Tipos permitidos: PDF, Word y Excel
  const allowedExtensions = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
  ];

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!allowedExtensions.includes(file.type)) {
      setUploadError('Formato no permitido. Solo se aceptan archivos PDF, Word o Excel.');
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    const success = await uploadFile(file);
    if (success) {
      alert('¡Archivo adjuntado con éxito en ClickUp!');
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="attachment-upload-container">
      <label className={`btn-upload-file ${uploading ? 'disabled' : ''}`}>
        {uploading ? (
          <span>⏳ Subiendo archivo...</span>
        ) : (
          <span>📎 Adjuntar Documento (PDF, Word, Excel)</span>
        )}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          disabled={uploading}
          accept=".pdf,.doc,.docx,.xls,.xlsx"
          style={{ display: 'none' }}
        />
      </label>
      
      {uploadError && <p className="upload-error-text">⚠️ {uploadError}</p>}
    </div>
  );
}