import { exportApi } from '@/api/export';
import type { ExportOptions } from '@/types/common';

export function useExport() {
  const exportData = async (
    data: unknown[],
    filename: string,
    format: ExportOptions['format']
  ) => {
    switch (format) {
      case 'csv':
        await exportApi.exportToCSV(data, filename);
        break;
      case 'excel':
        await exportApi.exportToExcel(data, filename);
        break;
      case 'pdf':
        await exportApi.exportToPDF(data, filename);
        break;
    }
  };

  return { exportData };
}

