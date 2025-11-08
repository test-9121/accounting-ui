import { useQuery } from '@tanstack/react-query';
import { adminApi } from '@/api/admin';
import { PieChart } from '@/components/charts/PieChart';
import { ChartSkeleton } from '@/components/charts/ChartSkeleton';

export function BusinessTypeChart() {
  const { data, isLoading } = useQuery({
    queryKey: ['business-types-distribution'],
    queryFn: () => adminApi.getBusinessTypesDistribution(),
  });

  if (isLoading) {
    return <ChartSkeleton title="Business Types Distribution" />;
  }

  const chartData = (data || []).map((item) => ({
    name: item.type,
    value: item.count,
  }));

  return (
    <PieChart
      data={chartData}
      title="Business Types Distribution"
      description="Distribution of businesses by type"
    />
  );
}

