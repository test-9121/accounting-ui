import type { LoginRequest, LoginResponse, SignupRequest } from '@/types/auth';
import type { Business, BusinessCreateRequest, BusinessUpdateRequest, BusinessFilters, BulkUploadResult } from '@/types/business';
import type { PaginatedResponse, PaginationParams, SortParams, ExportOptions } from '@/types/common';

export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface ApiErrorResponse {
  message: string;
  code?: string;
  errors?: Record<string, string[]>;
}

export type AuthApi = {
  login: (data: LoginRequest) => Promise<LoginResponse>;
  signup: (data: SignupRequest) => Promise<LoginResponse>;
  logout: () => Promise<void>;
  refreshToken: (refreshToken: string) => Promise<{ accessToken: string }>;
  getCurrentUser: () => Promise<LoginResponse['user']>;
};

export type BusinessApi = {
  getBusinesses: (params: PaginationParams & SortParams & { filters?: BusinessFilters }) => Promise<PaginatedResponse<Business>>;
  getBusiness: (id: string) => Promise<Business>;
  createBusiness: (data: BusinessCreateRequest) => Promise<Business>;
  updateBusiness: (id: string, data: BusinessUpdateRequest) => Promise<Business>;
  deleteBusiness: (id: string) => Promise<void>;
  bulkUpload: (file: File) => Promise<BulkUploadResult>;
  exportBusinesses: (options: ExportOptions) => Promise<Blob>;
};

export type AdminApi = {
  getDashboardMetrics: () => Promise<{
    totalBusinesses: number;
    totalUsers: number;
    activeSubscriptions: number;
    expiredSubscriptions: number;
  }>;
  getBusinessTypesDistribution: () => Promise<Array<{ type: string; count: number }>>;
  getLocationDistribution: () => Promise<Array<{ location: string; count: number }>>;
  getServicesDistribution: () => Promise<Array<{ service: string; count: number }>>;
  getNotifications: () => Promise<Array<{ id: string; message: string; type: string; createdAt: string }>>;
};

export type UserApi = {
  getProfile: () => Promise<{ user: LoginResponse['user']; business: Business }>;
  updateProfile: (data: Partial<SignupRequest>) => Promise<void>;
};

export type ExpandBusinessApi = {
  searchMatchingBusinesses: (filters: BusinessFilters) => Promise<Business[]>;
};

export type RecommendationsApi = {
  getRecommendations: (location: string) => Promise<Array<{
    id: string;
    businessType: string;
    reason: string;
    priority: number;
  }>>;
};

export type SettingsApi = {
  getEmailConfig: () => Promise<{
    smtpHost: string;
    smtpPort: number;
    smtpUser: string;
    smtpPassword: string;
  }>;
  updateEmailConfig: (config: {
    smtpHost: string;
    smtpPort: number;
    smtpUser: string;
    smtpPassword: string;
  }) => Promise<void>;
  testEmail: (to: string) => Promise<void>;
  getSubscriptionPlans: () => Promise<Array<{
    id: string;
    name: string;
    price: number;
    features: string[];
  }>>;
  assignSubscription: (businessId: string, planId: string) => Promise<void>;
};

