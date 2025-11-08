import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { businessCreateSchema } from '@/lib/validations';
import type { BusinessCreateRequest } from '@/types/business';
import { businessApi } from '@/api/business';
import { TextField } from '@/components/forms/TextField';
import { SelectField } from '@/components/forms/SelectField';
import { MultiSelectField } from '@/components/forms/MultiSelectField';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { BUSINESS_TYPES, SERVICES, US_STATES, COUNTRIES } from '@/lib/constants';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { toast } from 'sonner';

interface BusinessFormProps {
  businessId?: string;
  onSuccess?: () => void;
}

export function BusinessForm({ businessId, onSuccess }: BusinessFormProps) {
  const queryClient = useQueryClient();
  const isEdit = !!businessId;

  const { data: business, isLoading } = useQuery({
    queryKey: ['business', businessId],
    queryFn: () => businessApi.getBusiness(businessId!),
    enabled: isEdit,
  });

  const mutation = useMutation({
    mutationFn: (data: BusinessCreateRequest) =>
      isEdit
        ? businessApi.updateBusiness(businessId!, data)
        : businessApi.createBusiness(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['businesses'] });
      toast.success(isEdit ? 'Business updated successfully' : 'Business created successfully');
      onSuccess?.();
    },
    onError: () => {
      toast.error('Failed to save business');
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<BusinessCreateRequest>({
    resolver: zodResolver(businessCreateSchema),
    defaultValues: business
      ? {
          name: business.name,
          registrationId: business.registrationId,
          type: business.type,
          contactPerson: business.contactPerson,
          contactEmail: business.contactEmail,
          contactPhone: business.contactPhone,
          address: business.address,
          servicesProvided: business.servicesProvided.map((s) => s.id),
          status: business.status,
        }
      : undefined,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-12">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const onSubmit = (data: BusinessCreateRequest) => {
    mutation.mutate(data);
  };

  const businessTypeOptions = BUSINESS_TYPES.map((type) => ({ value: type, label: type }));
  const stateOptions = US_STATES.map((state) => ({ value: state, label: state }));
  const countryOptions = COUNTRIES.map((country) => ({ value: country, label: country }));
  const serviceOptions = SERVICES.map((service) => ({ value: service.id, label: service.name }));

  return (
    <Card>
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <TextField
              label="Business Name"
              name="name"
              register={register}
              error={errors.name}
              required
            />
            <TextField
              label="Registration ID"
              name="registrationId"
              register={register}
              error={errors.registrationId}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <SelectField
              label="Business Type"
              name="type"
              register={register}
              error={errors.type}
              options={businessTypeOptions}
              required
              value={watch('type')}
              onValueChange={(value) => setValue('type', value as any)}
            />
            <SelectField
              label="Status"
              name="status"
              register={register}
              error={errors.status}
              options={[
                { value: 'Active', label: 'Active' },
                { value: 'Inactive', label: 'Inactive' },
              ]}
              required
              value={watch('status')}
              onValueChange={(value) => setValue('status', value as any)}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <TextField
              label="Contact Person"
              name="contactPerson"
              register={register}
              error={errors.contactPerson}
              required
            />
            <TextField
              label="Contact Email"
              name="contactEmail"
              register={register}
              error={errors.contactEmail}
              type="email"
              required
            />
          </div>
          <TextField
            label="Contact Phone"
            name="contactPhone"
            register={register}
            error={errors.contactPhone}
            required
          />
          <div>
            <TextField
              label="Street Address"
              name="address.street"
              register={register}
              error={errors.address?.street}
              required
            />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <TextField
              label="City"
              name="address.city"
              register={register}
              error={errors.address?.city}
              required
            />
            <SelectField
              label="State"
              name="address.state"
              register={register}
              error={errors.address?.state}
              options={stateOptions}
              required
              value={watch('address.state')}
              onValueChange={(value) => setValue('address.state', value)}
            />
            <SelectField
              label="Country"
              name="address.country"
              register={register}
              error={errors.address?.country}
              options={countryOptions}
              required
              value={watch('address.country')}
              onValueChange={(value) => setValue('address.country', value)}
            />
          </div>
          <TextField
            label="Postal Code"
            name="address.postalCode"
            register={register}
            error={errors.address?.postalCode}
            required
          />
          <MultiSelectField
            label="Services Provided"
            name="servicesProvided"
            register={register}
            error={errors.servicesProvided}
            options={serviceOptions}
            required
            value={watch('servicesProvided') || []}
            onValueChange={(value) => setValue('servicesProvided', value)}
          />
          <div className="flex justify-end gap-4">
            <Button type="button" variant="outline" onClick={() => onSuccess?.()}>
              Cancel
            </Button>
            <Button type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? 'Saving...' : isEdit ? 'Update' : 'Create'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}

