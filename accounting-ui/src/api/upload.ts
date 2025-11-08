import { apiClient } from './client';
import type { BulkUploadResult } from '@/types/business';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const uploadApi = {
  uploadFile: async (file: File, endpoint: string): Promise<BulkUploadResult> => {
    await delay(2000);
    
    // Mock file upload
    const formData = new FormData();
    formData.append('file', file);
    
    // In real app, this would upload to backend
    return {
      inserted: Math.floor(Math.random() * 50) + 10,
      updated: Math.floor(Math.random() * 20) + 5,
      errors: [],
    };
  },
};

