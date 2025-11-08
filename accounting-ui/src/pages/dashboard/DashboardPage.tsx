import { MainLayout } from '@/components/layout/MainLayout';
import { useAuthStore } from '@/stores/authStore';
import { Role } from '@/types/auth';
import { MetricsCards } from '@/features/dashboard/components/MetricsCards';
import { BusinessTypeChart } from '@/features/dashboard/components/BusinessTypeChart';
import { LocationChart } from '@/features/dashboard/components/LocationChart';
import { ServicesChart } from '@/features/dashboard/components/ServicesChart';
import { NotificationsPanel } from '@/features/dashboard/components/NotificationsPanel';
import { UserProfileSummary } from '@/features/dashboard/components/UserProfileSummary';
import { RoleBasedFeature } from '@/components/permissions/RoleBasedFeature';

export function DashboardPage() {
  const { user } = useAuthStore();

  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {user?.name}!</p>
        </div>

        <RoleBasedFeature allowedRoles={[Role.ADMIN]}>
          <MetricsCards />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <BusinessTypeChart />
            <LocationChart />
          </div>
          <ServicesChart />
        </RoleBasedFeature>

        <RoleBasedFeature allowedRoles={[Role.USER]}>
          <UserProfileSummary />
        </RoleBasedFeature>

        <NotificationsPanel />
      </div>
    </MainLayout>
  );
}

