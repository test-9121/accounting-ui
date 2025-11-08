import { MainLayout } from '@/components/layout/MainLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { DataTable } from '@/components/tables/DataTable';
import type { ColumnDef } from '@tanstack/react-table';
import { Card, CardContent } from '@/components/ui/card';

// Placeholder data type for Ledger
interface LedgerEntry {
  id: string;
  date: string;
  account: string;
  debit: number;
  credit: number;
  description: string;
}

// Placeholder data
const mockLedgerData: LedgerEntry[] = [];

const columns: ColumnDef<LedgerEntry>[] = [
  { accessorKey: 'date', header: 'Date' },
  { accessorKey: 'account', header: 'Account' },
  { accessorKey: 'debit', header: 'Debit' },
  { accessorKey: 'credit', header: 'Credit' },
  { accessorKey: 'description', header: 'Description' },
];

export function LedgerPage() {
  return (
    <MainLayout>
      <PageHeader
        title="Ledger"
        description="General ledger with infinite scroll support"
      />
      <Card>
        <CardContent className="pt-6">
          <DataTable
            columns={columns}
            data={mockLedgerData}
            searchKey="ledger"
            stickyHeader
          />
        </CardContent>
      </Card>
    </MainLayout>
  );
}

