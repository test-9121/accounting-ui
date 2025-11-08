import { MainLayout } from '@/components/layout/MainLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { BusinessList } from '@/features/business/components/BusinessList';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { Role } from '@/types/auth';
import { PermissionGuard } from '@/components/permissions/PermissionGuard';

export function BusinessListPage() {
  const navigate = useNavigate();
  const { user } = useAuthStore();

  return (
    <MainLayout>
      <PageHeader
        title="Businesses"
        description="Manage your business directory"
        action={
          user?.role === Role.ADMIN && (
            <PermissionGuard permission="business:create">
              <Button onClick={() => navigate('/businesses/new')}>
                <Plus className="mr-2 h-4 w-4" />
                Add Business
              </Button>
            </PermissionGuard>
          )
        }
      />
      <BusinessList />
    </MainLayout>
  );
}

