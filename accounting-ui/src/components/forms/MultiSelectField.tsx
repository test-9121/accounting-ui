import { useState } from 'react';
import type { UseFormRegister } from 'react-hook-form';
import type { FieldError } from '@/types/forms';
import { Label } from '@/components/ui/label';
import { FormError } from './FormError';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';

interface MultiSelectOption {
  value: string;
  label: string;
}

interface MultiSelectFieldProps {
  label: string;
  name: string;
  register: UseFormRegister<any>;
  error?: FieldError;
  options: MultiSelectOption[];
  placeholder?: string;
  required?: boolean;
  className?: string;
  value?: string[];
  onValueChange?: (value: string[]) => void;
}

export function MultiSelectField({
  label,
  name,
  register,
  error,
  options,
  placeholder = 'Select items...',
  required,
  className,
  value = [],
  onValueChange,
}: MultiSelectFieldProps) {
  const [selected, setSelected] = useState<string[]>(value);
  const [open, setOpen] = useState(false);

  const handleToggle = (optionValue: string) => {
    const newSelected = selected.includes(optionValue)
      ? selected.filter((v) => v !== optionValue)
      : [...selected, optionValue];
    setSelected(newSelected);
    onValueChange?.(newSelected);
  };

  const handleRemove = (optionValue: string) => {
    const newSelected = selected.filter((v) => v !== optionValue);
    setSelected(newSelected);
    onValueChange?.(newSelected);
  };

  return (
    <div className={cn('space-y-2', className)}>
      <Label htmlFor={name}>
        {label}
        {required && <span className="text-destructive ml-1">*</span>}
      </Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            role="combobox"
            className={cn(
              'w-full justify-between',
              error && 'border-destructive'
            )}
          >
            {selected.length > 0
              ? `${selected.length} selected`
              : placeholder}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-full p-0">
          <div className="max-h-60 overflow-auto p-2">
            {options.map((option) => (
              <div
                key={option.value}
                className="flex items-center space-x-2 p-2 hover:bg-accent rounded"
              >
                <Checkbox
                  checked={selected.includes(option.value)}
                  onCheckedChange={() => handleToggle(option.value)}
                />
                <Label className="cursor-pointer flex-1">
                  {option.label}
                </Label>
              </div>
            ))}
          </div>
        </PopoverContent>
      </Popover>
      {selected.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-2">
          {selected.map((val) => {
            const option = options.find((o) => o.value === val);
            return (
              <Badge key={val} variant="secondary" className="gap-1">
                {option?.label}
                <button
                  type="button"
                  onClick={() => handleRemove(val)}
                  className="ml-1 hover:bg-destructive/20 rounded-full p-0.5"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            );
          })}
        </div>
      )}
      <input
        type="hidden"
        {...register(name, {
          required: required ? `${label} is required` : false,
        })}
        value={JSON.stringify(selected)}
      />
      {error && <FormError message={error.message} />}
    </div>
  );
}

