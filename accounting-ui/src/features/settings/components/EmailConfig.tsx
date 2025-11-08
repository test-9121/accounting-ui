import { useForm } from 'react-hook-form';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { settingsApi } from '@/api/settings';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { TextField } from '@/components/forms/TextField';
import { NumberField } from '@/components/forms/NumberField';
import { Button } from '@/components/ui/button';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { toast } from 'sonner';

export function EmailConfig() {
  const queryClient = useQueryClient();

  const { data: config, isLoading } = useQuery({
    queryKey: ['email-config'],
    queryFn: () => settingsApi.getEmailConfig(),
  });

  const updateMutation = useMutation({
    mutationFn: settingsApi.updateEmailConfig,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['email-config'] });
      toast.success('Email configuration updated successfully');
    },
    onError: () => {
      toast.error('Failed to update email configuration');
    },
  });

  const testMutation = useMutation({
    mutationFn: (to: string) => settingsApi.testEmail(to),
    onSuccess: () => {
      toast.success('Test email sent successfully');
    },
    onError: () => {
      toast.error('Failed to send test email');
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm({
    defaultValues: config,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const onSubmit = (data: any) => {
    updateMutation.mutate(data);
  };

  const handleTestEmail = () => {
    const email = watch('smtpUser');
    if (email) {
      testMutation.mutate(email);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Email Configuration</CardTitle>
        <CardDescription>Configure SMTP settings for email notifications</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <TextField
            label="SMTP Host"
            name="smtpHost"
            register={register}
            error={errors.smtpHost}
            required
          />
          <NumberField
            label="SMTP Port"
            name="smtpPort"
            register={register}
            error={errors.smtpPort}
            required
            min={1}
            max={65535}
          />
          <TextField
            label="SMTP User"
            name="smtpUser"
            register={register}
            error={errors.smtpUser}
            type="email"
            required
          />
          <TextField
            label="SMTP Password"
            name="smtpPassword"
            register={register}
            error={errors.smtpPassword}
            type="password"
            required
          />
          <div className="flex gap-2">
            <Button type="submit" disabled={updateMutation.isPending}>
              {updateMutation.isPending ? 'Saving...' : 'Save Configuration'}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleTestEmail}
              disabled={testMutation.isPending}
            >
              {testMutation.isPending ? 'Sending...' : 'Send Test Email'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

