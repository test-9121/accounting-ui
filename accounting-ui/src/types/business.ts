import type { Address } from './common';

export type BusinessType =
  | 'Retail'
  | 'Wholesale'
  | 'Manufacturing'
  | 'Service'
  | 'Technology'
  | 'Healthcare'
  | 'Education'
  | 'Real Estate'
  | 'Finance'
  | 'Other';

export type BusinessStatus = 'Active' | 'Inactive';

export interface Business {
  id: string;
  name: string;
  registrationId: string;
  type: BusinessType;
  contactPerson: string;
  contactEmail: string;
  contactPhone: string;
  address: Address;
  servicesProvided: Service[];
  status: BusinessStatus;
  createdAt: string;
  updatedAt: string;
}

export interface Service {
  id: string;
  name: string;
  category: string;
  description?: string;
}

export interface BusinessCreateRequest {
  name: string;
  registrationId: string;
  type: BusinessType;
  contactPerson: string;
  contactEmail: string;
  contactPhone: string;
  address: Address;
  servicesProvided: string[];
  status: BusinessStatus;
}

export interface BusinessUpdateRequest extends Partial<BusinessCreateRequest> {}

export interface BusinessFilters {
  name?: string;
  type?: BusinessType;
  city?: string;
  state?: string;
  country?: string;
  services?: string[];
  status?: BusinessStatus;
}

export interface BulkUploadResult {
  inserted: number;
  updated: number;
  errors: BulkUploadError[];
}

export interface BulkUploadError {
  row: number;
  reason: string;
  data?: Record<string, unknown>;
}

