import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { ColumnDef } from '@tanstack/react-table';
import type { Business } from '@/types/business';
import { DataTable } from '@/components/tables/DataTable';
import { TableActions } from '@/components/tables/TableActions';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { businessApi } from '@/api/business';
import { useAuthStore } from '@/stores/authStore';
import { Role } from '@/types/auth';
import { formatDate } from '@/lib/utils';
import { DEFAULT_PAGE_SIZE } from '@/lib/constants';

export function BusinessList() {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['businesses', page, search],
    queryFn: () =>
      businessApi.getBusinesses({
        page,
        pageSize: DEFAULT_PAGE_SIZE,
        field: 'name',
        direction: 'asc',
        filters: search ? { name: search } : undefined,
      }),
  });

  const columns: ColumnDef<Business>[] = [
    {
      accessorKey: 'name',
      header: 'Name',
      cell: ({ row }) => (
        <Button
          variant="link"
          className="p-0 h-auto font-semibold"
          onClick={() => navigate(`/businesses/${row.original.id}`)}
        >
          {row.original.name}
        </Button>
      ),
    },
    {
      accessorKey: 'type',
      header: 'Type',
    },
    {
      accessorKey: 'address.city',
      header: 'City',
      cell: ({ row }) => row.original.address.city,
    },
    {
      accessorKey: 'address.state',
      header: 'State',
      cell: ({ row }) => row.original.address.state,
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: ({ row }) => (
        <Badge variant={row.original.status === 'Active' ? 'default' : 'secondary'}>
          {row.original.status}
        </Badge>
      ),
    },
    {
      accessorKey: 'createdAt',
      header: 'Created',
      cell: ({ row }) => formatDate(row.original.createdAt),
    },
    ...(user?.role === Role.ADMIN
      ? [
          {
            id: 'actions',
            cell: ({ row }) => (
              <TableActions
                onView={() => navigate(`/businesses/${row.original.id}`)}
                onEdit={() => navigate(`/businesses/${row.original.id}/edit`)}
                onDelete={() => {
                  // Handle delete
                }}
              />
            ),
          },
        ]
      : []),
  ];

  return (
    <DataTable
      columns={columns}
      data={data?.data || []}
      isLoading={isLoading}
      searchKey="businesses"
      onSearch={setSearch}
    />
  );
}

