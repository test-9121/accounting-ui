import type { UseFormRegister } from 'react-hook-form';
import type { FieldError } from '@/types/forms';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { FormError } from './FormError';
import { cn } from '@/lib/utils';

interface SelectOption {
  value: string;
  label: string;
}

interface SelectFieldProps {
  label: string;
  name: string;
  register: UseFormRegister<any>;
  error?: FieldError;
  options: SelectOption[];
  placeholder?: string;
  required?: boolean;
  className?: string;
  value?: string;
  onValueChange?: (value: string) => void;
}

export function SelectField({
  label,
  name,
  register,
  error,
  options,
  placeholder = 'Select...',
  required,
  className,
  value,
  onValueChange,
}: SelectFieldProps) {
  return (
    <div className={cn('space-y-2', className)}>
      <Label htmlFor={name}>
        {label}
        {required && <span className="text-destructive ml-1">*</span>}
      </Label>
      <Select value={value} onValueChange={onValueChange}>
        <SelectTrigger id={name} className={error ? 'border-destructive' : ''}>
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <input
        type="hidden"
        {...register(name, { required: required ? `${label} is required` : false })}
        value={value || ''}
      />
      {error && <FormError message={error.message} />}
    </div>
  );
}

