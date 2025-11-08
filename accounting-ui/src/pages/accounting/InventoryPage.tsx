import { MainLayout } from '@/components/layout/MainLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { DataTable } from '@/components/tables/DataTable';
import type { ColumnDef } from '@tanstack/react-table';
import { Card, CardContent } from '@/components/ui/card';

interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  category: string;
}

const mockInventoryData: InventoryItem[] = [];

const columns: ColumnDef<InventoryItem>[] = [
  { accessorKey: 'name', header: 'Item Name' },
  { accessorKey: 'sku', header: 'SKU' },
  { accessorKey: 'quantity', header: 'Quantity' },
  { accessorKey: 'unitPrice', header: 'Unit Price' },
  { accessorKey: 'category', header: 'Category' },
];

export function InventoryPage() {
  return (
    <MainLayout>
      <PageHeader
        title="Inventory"
        description="Inventory management with large dataset support"
      />
      <Card>
        <CardContent className="pt-6">
          <DataTable
            columns={columns}
            data={mockInventoryData}
            searchKey="inventory"
            stickyHeader
          />
        </CardContent>
      </Card>
    </MainLayout>
  );
}

