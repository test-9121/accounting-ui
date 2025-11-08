import { MainLayout } from '@/components/layout/MainLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { BusinessIdeaRecommendations } from '@/features/recommendations/components/BusinessIdeaRecommendations';

export function RecommendationsPage() {
  return (
    <MainLayout>
      <PageHeader
        title="Business Recommendations"
        description="Get AI-powered recommendations for new business opportunities"
      />
      <BusinessIdeaRecommendations />
    </MainLayout>
  );
}

