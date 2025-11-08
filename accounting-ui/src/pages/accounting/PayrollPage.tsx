import { MainLayout } from '@/components/layout/MainLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { DataTable } from '@/components/tables/DataTable';
import type { ColumnDef } from '@tanstack/react-table';
import { Card, CardContent } from '@/components/ui/card';

interface PayrollEmployee {
  id: string;
  name: string;
  employeeId: string;
  department: string;
  salary: number;
  status: string;
}

const mockPayrollData: PayrollEmployee[] = [];

const columns: ColumnDef<PayrollEmployee>[] = [
  { accessorKey: 'name', header: 'Employee Name' },
  { accessorKey: 'employeeId', header: 'Employee ID' },
  { accessorKey: 'department', header: 'Department' },
  { accessorKey: 'salary', header: 'Salary' },
  { accessorKey: 'status', header: 'Status' },
];

export function PayrollPage() {
  return (
    <MainLayout>
      <PageHeader
        title="Payroll"
        description="Employee payroll management"
      />
      <Card>
        <CardContent className="pt-6">
          <DataTable
            columns={columns}
            data={mockPayrollData}
            searchKey="payroll"
            stickyHeader
          />
        </CardContent>
      </Card>
    </MainLayout>
  );
}

