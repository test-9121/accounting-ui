import { MainLayout } from '@/components/layout/MainLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { DataTable } from '@/components/tables/DataTable';
import type { ColumnDef } from '@tanstack/react-table';
import { Card, CardContent } from '@/components/ui/card';

interface GSTRReport {
  id: string;
  period: string;
  gstin: string;
  totalSales: number;
  totalPurchases: number;
  taxLiability: number;
  status: string;
}

const mockGSTRData: GSTRReport[] = [];

const columns: ColumnDef<GSTRReport>[] = [
  { accessorKey: 'period', header: 'Period' },
  { accessorKey: 'gstin', header: 'GSTIN' },
  { accessorKey: 'totalSales', header: 'Total Sales' },
  { accessorKey: 'totalPurchases', header: 'Total Purchases' },
  { accessorKey: 'taxLiability', header: 'Tax Liability' },
  { accessorKey: 'status', header: 'Status' },
];

export function GSTRPage() {
  return (
    <MainLayout>
      <PageHeader
        title="GSTR Reports"
        description="GST return filing and reports"
      />
      <Card>
        <CardContent className="pt-6">
          <DataTable
            columns={columns}
            data={mockGSTRData}
            searchKey="gstr"
            stickyHeader
          />
        </CardContent>
      </Card>
    </MainLayout>
  );
}

