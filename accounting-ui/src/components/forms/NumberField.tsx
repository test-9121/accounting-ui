import type { UseFormRegister } from 'react-hook-form';
import type { FieldError } from '@/types/forms';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { FormError } from './FormError';
import { cn } from '@/lib/utils';

interface NumberFieldProps {
  label: string;
  name: string;
  register: UseFormRegister<any>;
  error?: FieldError;
  placeholder?: string;
  required?: boolean;
  min?: number;
  max?: number;
  step?: number;
  className?: string;
}

export function NumberField({
  label,
  name,
  register,
  error,
  placeholder,
  required,
  min,
  max,
  step,
  className,
}: NumberFieldProps) {
  return (
    <div className={cn('space-y-2', className)}>
      <Label htmlFor={name}>
        {label}
        {required && <span className="text-destructive ml-1">*</span>}
      </Label>
      <Input
        id={name}
        type="number"
        placeholder={placeholder}
        min={min}
        max={max}
        step={step}
        {...register(name, {
          required: required ? `${label} is required` : false,
          valueAsNumber: true,
        })}
        className={error ? 'border-destructive' : ''}
      />
      {error && <FormError message={error.message} />}
    </div>
  );
}

