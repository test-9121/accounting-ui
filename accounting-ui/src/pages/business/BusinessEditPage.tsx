import { MainLayout } from '@/components/layout/MainLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { BusinessForm } from '@/features/business/components/BusinessForm';
import { useNavigate, useParams } from 'react-router-dom';

export function BusinessEditPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  return (
    <MainLayout>
      <PageHeader
        title="Edit Business"
        description="Update business information"
      />
      <BusinessForm businessId={id} onSuccess={() => navigate('/businesses')} />
    </MainLayout>
  );
}

