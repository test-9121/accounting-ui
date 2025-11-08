import type { UseFormRegister } from 'react-hook-form';
import type { FieldError } from '@/types/forms';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { FormError } from './FormError';
import { cn } from '@/lib/utils';

interface CheckboxFieldProps {
  label: string;
  name: string;
  register: UseFormRegister<any>;
  error?: FieldError;
  required?: boolean;
  className?: string;
}

export function CheckboxField({
  label,
  name,
  register,
  error,
  required,
  className,
}: CheckboxFieldProps) {
  return (
    <div className={cn('flex items-center space-x-2', className)}>
      <Checkbox
        id={name}
        {...register(name, { required: required ? `${label} is required` : false })}
      />
      <Label htmlFor={name} className="cursor-pointer">
        {label}
        {required && <span className="text-destructive ml-1">*</span>}
      </Label>
      {error && <FormError message={error.message} />}
    </div>
  );
}

