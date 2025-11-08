import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { signupSchema } from '@/lib/validations';
import { TextField } from '@/components/forms/TextField';
import { SelectField } from '@/components/forms/SelectField';
import { MultiSelectField } from '@/components/forms/MultiSelectField';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useAuth } from '../hooks/useAuth';
import type { SignupRequest } from '@/types/auth';
import { BUSINESS_TYPES, SERVICES, US_STATES, COUNTRIES } from '@/lib/constants';

export function SignupForm() {
  const { signup, isLoading } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<SignupRequest>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = (data: SignupRequest) => {
    signup(data);
  };

  const businessTypeOptions = BUSINESS_TYPES.map((type) => ({ value: type, label: type }));
  const stateOptions = US_STATES.map((state) => ({ value: state, label: state }));
  const countryOptions = COUNTRIES.map((country) => ({ value: country, label: country }));
  const serviceOptions = SERVICES.map((service) => ({ value: service.id, label: service.name }));

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>Sign Up</CardTitle>
        <CardDescription>Create a new business account</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <TextField
              label="Organization Name"
              name="organizationName"
              register={register}
              error={errors.organizationName}
              required
            />
            <SelectField
              label="Business Type"
              name="businessType"
              register={register}
              error={errors.businessType}
              options={businessTypeOptions}
              required
              value={watch('businessType')}
              onValueChange={(value) => setValue('businessType', value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <TextField
              label="Your Name"
              name="name"
              register={register}
              error={errors.name}
              required
            />
            <TextField
              label="Email"
              name="email"
              register={register}
              error={errors.email}
              type="email"
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <TextField
              label="Password"
              name="password"
              register={register}
              error={errors.password}
              type="password"
              required
            />
            <TextField
              label="Confirm Password"
              name="confirmPassword"
              register={register}
              error={errors.confirmPassword}
              type="password"
              required
            />
          </div>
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
          <div>
            <TextField
              label="Postal Code"
              name="address.postalCode"
              register={register}
              error={errors.address?.postalCode}
              required
            />
          </div>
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
          <Button type="submit" className="w-full" disabled={isLoading}>
            {isLoading ? 'Creating account...' : 'Sign Up'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

