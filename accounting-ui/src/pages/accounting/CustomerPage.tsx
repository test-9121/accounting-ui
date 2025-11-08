import { MainLayout } from '@/components/layout/MainLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { DataTable } from '@/components/tables/DataTable';
import type { ColumnDef } from '@tanstack/react-table';
import { Card, CardContent } from '@/components/ui/card';

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalOrders: number;
  totalValue: number;
}

const mockCustomerData: Customer[] = [];

const columns: ColumnDef<Customer>[] = [
  { accessorKey: 'name', header: 'Name' },
  { accessorKey: 'email', header: 'Email' },
  { accessorKey: 'phone', header: 'Phone' },
  { accessorKey: 'totalOrders', header: 'Total Orders' },
  { accessorKey: 'totalValue', header: 'Total Value' },
];

export function CustomerPage() {
  return (
    <MainLayout>
      <PageHeader
        title="Customers"
        description="Customer management"
      />
      <Card>
        <CardContent className="pt-6">
          <DataTable
            columns={columns}
            data={mockCustomerData}
            searchKey="customers"
            stickyHeader
          />
        </CardContent>
      </Card>
    </MainLayout>
  );
}

