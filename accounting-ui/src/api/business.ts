import { apiClient } from './client';
import type { Business, BusinessCreateRequest, BusinessUpdateRequest, BusinessFilters, BulkUploadResult } from '@/types/business';
import type { PaginatedResponse, PaginationParams, SortParams, ExportOptions } from '@/types/common';
import { mockBusinesses, generateMockBusinesses } from './mockData';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const businessApi = {
  getBusinesses: async (
    params: PaginationParams & SortParams & { filters?: BusinessFilters }
  ): Promise<PaginatedResponse<Business>> => {
    await delay(400);
    
    let filtered = [...mockBusinesses];
    
    // Apply filters
    if (params.filters) {
      if (params.filters.name) {
        filtered = filtered.filter(b => 
          b.name.toLowerCase().includes(params.filters!.name!.toLowerCase())
        );
      }
      if (params.filters.type) {
        filtered = filtered.filter(b => b.type === params.filters!.type);
      }
      if (params.filters.city) {
        filtered = filtered.filter(b => 
          b.address.city.toLowerCase().includes(params.filters!.city!.toLowerCase())
        );
      }
      if (params.filters.state) {
        filtered = filtered.filter(b => b.address.state === params.filters!.state);
      }
      if (params.filters.country) {
        filtered = filtered.filter(b => b.address.country === params.filters!.country);
      }
      if (params.filters.status) {
        filtered = filtered.filter(b => b.status === params.filters!.status);
      }
    }
    
    // Apply sorting
    if (params.field && params.direction) {
      filtered.sort((a, b) => {
        const aVal = (a as any)[params.field];
        const bVal = (b as any)[params.field];
        const comparison = aVal > bVal ? 1 : aVal < bVal ? -1 : 0;
        return params.direction === 'asc' ? comparison : -comparison;
      });
    }
    
    // Apply pagination
    const start = (params.page - 1) * params.pageSize;
    const end = start + params.pageSize;
    const paginated = filtered.slice(start, end);
    
    return {
      data: paginated,
      total: filtered.length,
      page: params.page,
      pageSize: params.pageSize,
      totalPages: Math.ceil(filtered.length / params.pageSize),
    };
  },

  getBusiness: async (id: string): Promise<Business> => {
    await delay(300);
    const business = mockBusinesses.find(b => b.id === id);
    if (!business) {
      throw new Error('Business not found');
    }
    return business;
  },

  createBusiness: async (data: BusinessCreateRequest): Promise<Business> => {
    await delay(500);
    const newBusiness: Business = {
      id: `business-${Date.now()}`,
      ...data,
      servicesProvided: data.servicesProvided.map(id => ({
        id,
        name: `Service ${id}`,
        category: 'General',
      })),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    mockBusinesses.push(newBusiness);
    return newBusiness;
  },

  updateBusiness: async (id: string, data: BusinessUpdateRequest): Promise<Business> => {
    await delay(500);
    const index = mockBusinesses.findIndex(b => b.id === id);
    if (index === -1) {
      throw new Error('Business not found');
    }
    const updated = {
      ...mockBusinesses[index],
      ...data,
      updatedAt: new Date().toISOString(),
    };
    mockBusinesses[index] = updated;
    return updated;
  },

  deleteBusiness: async (id: string): Promise<void> => {
    await delay(400);
    const index = mockBusinesses.findIndex(b => b.id === id);
    if (index !== -1) {
      mockBusinesses.splice(index, 1);
    }
  },

  bulkUpload: async (file: File): Promise<BulkUploadResult> => {
    await delay(2000);
    // Mock bulk upload
    const inserted = Math.floor(Math.random() * 50) + 10;
    const updated = Math.floor(Math.random() * 20) + 5;
    const errors: BulkUploadResult['errors'] = [];
    
    if (Math.random() > 0.7) {
      errors.push({
        row: 15,
        reason: 'Invalid email format',
        data: { email: 'invalid-email' },
      });
    }
    
    return { inserted, updated, errors };
  },

  exportBusinesses: async (options: ExportOptions): Promise<Blob> => {
    await delay(1000);
    // Mock export - return a simple CSV blob
    const csv = 'Name,Type,City,State\nBusiness 1,Retail,City 1,State 1\n';
    return new Blob([csv], { type: 'text/csv' });
  },
};

