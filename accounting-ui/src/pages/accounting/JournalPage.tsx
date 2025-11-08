import { MainLayout } from '@/components/layout/MainLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { DataTable } from '@/components/tables/DataTable';
import type { ColumnDef } from '@tanstack/react-table';
import { Card, CardContent } from '@/components/ui/card';

interface JournalEntry {
  id: string;
  date: string;
  entryNumber: string;
  description: string;
  accounts: string[];
  amount: number;
}

const mockJournalData: JournalEntry[] = [];

const columns: ColumnDef<JournalEntry>[] = [
  { accessorKey: 'date', header: 'Date' },
  { accessorKey: 'entryNumber', header: 'Entry #' },
  { accessorKey: 'description', header: 'Description' },
  { accessorKey: 'amount', header: 'Amount' },
];

export function JournalPage() {
  return (
    <MainLayout>
      <PageHeader
        title="Journal Entries"
        description="Journal entry list with keyboard shortcuts and autosave"
      />
      <Card>
        <CardContent className="pt-6">
          <DataTable
            columns={columns}
            data={mockJournalData}
            searchKey="journal"
            stickyHeader
          />
        </CardContent>
      </Card>
    </MainLayout>
  );
}

