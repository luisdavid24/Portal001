import { useState } from 'react';
import { clickUpService } from '../services/clickupService';

export function useUploadAttachment(taskId: string, token: string | undefined) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const uploadFile = async (file: File): Promise<boolean> => {
    if (!token) {
      setUploadError('Falta el token de autenticación.');
      return false;
    }

    try {
      setUploading(true);
      setUploadError(null);
      await clickUpService.uploadAttachment(taskId, token, file);
      return true;
    } catch (err: any) {
      setUploadError(err.message || 'Error al subir el archivo.');
      return false;
    } finally {
      setUploading(false);
    }
  };

  return { uploadFile, uploading, uploadError, setUploadError };
}