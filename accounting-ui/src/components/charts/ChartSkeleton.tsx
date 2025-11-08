import { ChartCard } from './ChartCard';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';

export function ChartSkeleton({ title }: { title: string }) {
  return (
    <ChartCard title={title}>
      <div className="flex items-center justify-center h-[300px]">
        <LoadingSpinner size="lg" />
      </div>
    </ChartCard>
  );
}

