import { useState } from 'react';
import { MainLayout } from '@/components/layout/MainLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { BusinessSearch } from '@/features/expand-business/components/BusinessSearch';
import { MatchingBusinessList } from '@/features/expand-business/components/MatchingBusinessList';
import type { BusinessFilters } from '@/types/business';

export function ExpandBusinessPage() {
  const [filters, setFilters] = useState<BusinessFilters>({});

  return (
    <MainLayout>
      <PageHeader
        title="Expand Business"
        description="Find matching businesses and explore new opportunities"
      />
      <div className="space-y-6">
        <BusinessSearch onSearch={setFilters} />
        <MatchingBusinessList filters={filters} />
      </div>
    </MainLayout>
  );
}

