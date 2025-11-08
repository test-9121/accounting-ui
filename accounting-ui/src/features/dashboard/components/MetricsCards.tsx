import { useQuery } from '@tanstack/react-query';
import { adminApi } from '@/api/admin';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Building2, Users, CreditCard, AlertCircle } from 'lucide-react';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';

export function MetricsCards() {
  const { data, isLoading } = useQuery({
    queryKey: ['dashboard-metrics'],
    queryFn: () => adminApi.getDashboardMetrics(),
  });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i}>
            <CardContent className="flex items-center justify-center p-6">
              <LoadingSpinner />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const metrics = [
    {
      title: 'Total Businesses',
      value: data?.totalBusinesses || 0,
      icon: Building2,
      description: 'Registered businesses',
    },
    {
      title: 'Total Users',
      value: data?.totalUsers || 0,
      icon: Users,
      description: 'Active users',
    },
    {
      title: 'Active Subscriptions',
      value: data?.activeSubscriptions || 0,
      icon: CreditCard,
      description: 'Premium plans',
    },
    {
      title: 'Expired Subscriptions',
      value: data?.expiredSubscriptions || 0,
      icon: AlertCircle,
      description: 'Needs renewal',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      {metrics.map((metric) => {
        const Icon = metric.icon;
        return (
          <Card key={metric.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
              <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <p className="text-xs text-muted-foreground">{metric.description}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

