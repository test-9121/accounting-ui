import { MainLayout } from '@/components/layout/MainLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { DataTable } from '@/components/tables/DataTable';
import type { ColumnDef } from '@tanstack/react-table';
import { Card, CardContent } from '@/components/ui/card';

interface Vendor {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalPurchases: number;
  totalValue: number;
}

const mockVendorData: Vendor[] = [];

const columns: ColumnDef<Vendor>[] = [
  { accessorKey: 'name', header: 'Name' },
  { accessorKey: 'email', header: 'Email' },
  { accessorKey: 'phone', header: 'Phone' },
  { accessorKey: 'totalPurchases', header: 'Total Purchases' },
  { accessorKey: 'totalValue', header: 'Total Value' },
];

export function VendorPage() {
  return (
    <MainLayout>
      <PageHeader
        title="Vendors"
        description="Vendor management"
      />
      <Card>
        <CardContent className="pt-6">
          <DataTable
            columns={columns}
            data={mockVendorData}
            searchKey="vendors"
            stickyHeader
          />
        </CardContent>
      </Card>
    </MainLayout>
  );
}

