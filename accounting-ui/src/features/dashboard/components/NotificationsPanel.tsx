import { useQuery } from '@tanstack/react-query';
import { adminApi } from '@/api/admin';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Bell } from 'lucide-react';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { formatDateTime } from '@/lib/utils';

export function NotificationsPanel() {
  const { data, isLoading } = useQuery({
    queryKey: ['notifications'],
    queryFn: () => adminApi.getNotifications(),
  });

  if (isLoading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center p-6">
          <LoadingSpinner />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5" />
          Notifications
        </CardTitle>
        <CardDescription>Recent system notifications</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {(data || []).map((notification) => (
            <div
              key={notification.id}
              className="flex items-start justify-between p-3 border rounded-lg"
            >
              <div className="flex-1">
                <p className="text-sm">{notification.message}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {formatDateTime(notification.createdAt)}
                </p>
              </div>
              <Badge
                variant={
                  notification.type === 'error'
                    ? 'destructive'
                    : notification.type === 'success'
                    ? 'default'
                    : 'secondary'
                }
              >
                {notification.type}
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

