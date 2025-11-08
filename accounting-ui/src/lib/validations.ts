import { z } from 'zod';
import { BUSINESS_TYPES } from './constants';

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const signupSchema = z.object({
  organizationName: z.string().min(2, 'Organization name must be at least 2 characters'),
  businessType: z.string().min(1, 'Business type is required'),
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
  address: z.object({
    street: z.string().min(1, 'Street address is required'),
    city: z.string().min(1, 'City is required'),
    state: z.string().min(1, 'State is required'),
    country: z.string().min(1, 'Country is required'),
    postalCode: z.string().min(1, 'Postal code is required'),
  }),
  servicesProvided: z.array(z.string()).min(1, 'Select at least one service'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

export const businessCreateSchema = z.object({
  name: z.string().min(2, 'Business name must be at least 2 characters'),
  registrationId: z.string().min(1, 'Registration ID is required'),
  type: z.enum(BUSINESS_TYPES as [string, ...string[]], {
    errorMap: () => ({ message: 'Invalid business type' }),
  }),
  contactPerson: z.string().min(2, 'Contact person name is required'),
  contactEmail: z.string().email('Invalid email address'),
  contactPhone: z.string().min(10, 'Phone number must be at least 10 digits'),
  address: z.object({
    street: z.string().min(1, 'Street address is required'),
    city: z.string().min(1, 'City is required'),
    state: z.string().min(1, 'State is required'),
    country: z.string().min(1, 'Country is required'),
    postalCode: z.string().min(1, 'Postal code is required'),
  }),
  servicesProvided: z.array(z.string()).min(1, 'Select at least one service'),
  status: z.enum(['Active', 'Inactive']),
});

export const businessUpdateSchema = businessCreateSchema.partial();

export const businessSearchSchema = z.object({
  businessType: z.string().optional(),
  city: z.string().optional(),
  state: z.string().optional(),
  country: z.string().optional(),
});

export const recommendationRequestSchema = z.object({
  location: z.string().min(1, 'Location is required'),
});

