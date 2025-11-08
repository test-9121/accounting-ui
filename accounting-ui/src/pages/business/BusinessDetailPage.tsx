import { MainLayout } from '@/components/layout/MainLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { BusinessDetails } from '@/features/business/components/BusinessDetails';
import { useParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Pencil } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';
import { Role } from '@/types/auth';

export function BusinessDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuthStore();

  return (
    <MainLayout>
      <PageHeader
        title="Business Details"
        description="View business information"
        action={
          user?.role === Role.ADMIN && id && (
            <Button onClick={() => navigate(`/businesses/${id}/edit`)}>
              <Pencil className="mr-2 h-4 w-4" />
              Edit
            </Button>
          )
        }
      />
      {id && <BusinessDetails businessId={id} />}
    </MainLayout>
  );
}

