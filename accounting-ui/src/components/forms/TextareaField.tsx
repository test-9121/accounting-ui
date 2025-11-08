import type { UseFormRegister } from 'react-hook-form';
import type { FieldError } from '@/types/forms';
import { Label } from '@/components/ui/label';
import { FormError } from './FormError';
import { cn } from '@/lib/utils';
import { Textarea } from '@/components/ui/textarea';

interface TextareaFieldProps {
  label: string;
  name: string;
  register: UseFormRegister<any>;
  error?: FieldError;
  placeholder?: string;
  required?: boolean;
  rows?: number;
  className?: string;
}

export function TextareaField({
  label,
  name,
  register,
  error,
  placeholder,
  required,
  rows = 4,
  className,
}: TextareaFieldProps) {
  return (
    <div className={cn('space-y-2', className)}>
      <Label htmlFor={name}>
        {label}
        {required && <span className="text-destructive ml-1">*</span>}
      </Label>
      <Textarea
        id={name}
        placeholder={placeholder}
        rows={rows}
        {...register(name, { required: required ? `${label} is required` : false })}
        className={error ? 'border-destructive' : ''}
      />
      {error && <FormError message={error.message} />}
    </div>
  );
}

