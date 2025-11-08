import { MainLayout } from '@/components/layout/MainLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { BusinessForm } from '@/features/business/components/BusinessForm';
import { useNavigate } from 'react-router-dom';

export function BusinessCreatePage() {
  const navigate = useNavigate();

  return (
    <MainLayout>
      <PageHeader
        title="Create Business"
        description="Add a new business to the directory"
      />
      <BusinessForm onSuccess={() => navigate('/businesses')} />
    </MainLayout>
  );
}

