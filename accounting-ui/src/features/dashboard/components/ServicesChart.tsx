import { useQuery } from '@tanstack/react-query';
import { adminApi } from '@/api/admin';
import { BarChart } from '@/components/charts/BarChart';
import { ChartSkeleton } from '@/components/charts/ChartSkeleton';

export function ServicesChart() {
  const { data, isLoading } = useQuery({
    queryKey: ['services-distribution'],
    queryFn: () => adminApi.getServicesDistribution(),
  });

  if (isLoading) {
    return <ChartSkeleton title="Services Distribution" />;
  }

  const chartData = (data || []).map((item) => ({
    name: item.service,
    count: item.count,
  }));

  return (
    <BarChart
      data={chartData}
      title="Services Distribution"
      description="Most popular services"
      dataKeys={['count']}
    />
  );
}

