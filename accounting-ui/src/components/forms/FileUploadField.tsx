import { useRef, useState } from 'react';
import type { UseFormRegister } from 'react-hook-form';
import type { FieldError } from '@/types/forms';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { FormError } from './FormError';
import { Upload, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FileUploadFieldProps {
  label: string;
  name: string;
  register: UseFormRegister<any>;
  error?: FieldError;
  accept?: string;
  required?: boolean;
  className?: string;
  maxSizeMB?: number;
}

export function FileUploadField({
  label,
  name,
  register,
  error,
  accept,
  required,
  className,
  maxSizeMB = 10,
}: FileUploadFieldProps) {
  const [file, setFile] = useState<File | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.size > maxSizeMB * 1024 * 1024) {
        alert(`File size must be less than ${maxSizeMB}MB`);
        return;
      }
      setFile(selectedFile);
    }
  };

  const handleRemove = () => {
    setFile(null);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  return (
    <div className={cn('space-y-2', className)}>
      <Label htmlFor={name}>
        {label}
        {required && <span className="text-destructive ml-1">*</span>}
      </Label>
      <div className="flex items-center gap-2">
        <input
          id={name}
          type="file"
          accept={accept}
          ref={inputRef}
          {...register(name, {
            required: required ? `${label} is required` : false,
          })}
          onChange={handleFileChange}
          className="hidden"
        />
        <Button
          type="button"
          variant="outline"
          onClick={() => inputRef.current?.click()}
          className={cn(error && 'border-destructive')}
        >
          <Upload className="h-4 w-4 mr-2" />
          Choose File
        </Button>
        {file && (
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">{file.name}</span>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={handleRemove}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        )}
      </div>
      {error && <FormError message={error.message} />}
    </div>
  );
}

