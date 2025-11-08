import type { UseFormRegister } from 'react-hook-form';
import type { FieldError } from '@/types/forms';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { FormError } from './FormError';
import { cn } from '@/lib/utils';

interface TextFieldProps {
  label: string;
  name: string;
  register: UseFormRegister<any>;
  error?: FieldError;
  placeholder?: string;
  required?: boolean;
  type?: string;
  className?: string;
}

export function TextField({
  label,
  name,
  register,
  error,
  placeholder,
  required,
  type = 'text',
  className,
}: TextFieldProps) {
  return (
    <div className={cn('space-y-2', className)}>
      <Label htmlFor={name}>
        {label}
        {required && <span className="text-destructive ml-1">*</span>}
      </Label>
      <Input
        id={name}
        type={type}
        placeholder={placeholder}
        {...register(name, { required: required ? `${label} is required` : false })}
        className={error ? 'border-destructive' : ''}
      />
      {error && <FormError message={error.message} />}
    </div>
  );
}

