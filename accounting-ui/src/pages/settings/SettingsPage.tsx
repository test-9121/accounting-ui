import { MainLayout } from '@/components/layout/MainLayout';
import { PageHeader } from '@/components/common/PageHeader';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { EmailConfig } from '@/features/settings/components/EmailConfig';
import { SubscriptionManagement } from '@/features/settings/components/SubscriptionManagement';

export function SettingsPage() {
  return (
    <MainLayout>
      <PageHeader title="Settings" description="Manage system settings and configurations" />
      <Tabs defaultValue="email" className="w-full">
        <TabsList>
          <TabsTrigger value="email">Email Configuration</TabsTrigger>
          <TabsTrigger value="subscriptions">Subscription Management</TabsTrigger>
        </TabsList>
        <TabsContent value="email">
          <EmailConfig />
        </TabsContent>
        <TabsContent value="subscriptions">
          <SubscriptionManagement />
        </TabsContent>
      </Tabs>
    </MainLayout>
  );
}

