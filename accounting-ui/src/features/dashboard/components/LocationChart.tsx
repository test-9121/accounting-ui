import { useQuery } from '@tanstack/react-query';
import { adminApi } from '@/api/admin';
import { BarChart } from '@/components/charts/BarChart';
import { ChartSkeleton } from '@/components/charts/ChartSkeleton';

export function LocationChart() {
  const { data, isLoading } = useQuery({
    queryKey: ['location-distribution'],
    queryFn: () => adminApi.getLocationDistribution(),
  });

  if (isLoading) {
    return <ChartSkeleton title="Location Distribution" />;
  }

  const chartData = (data || []).map((item) => ({
    name: item.location,
    count: item.count,
  }));

  return (
    <BarChart
      data={chartData}
      title="Location Distribution"
      description="Top locations by business count"
      dataKeys={['count']}
    />
  );
}

