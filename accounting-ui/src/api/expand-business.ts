import { apiClient } from './client';
import type { Business, BusinessFilters } from '@/types/business';
import { mockBusinesses } from './mockData';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const expandBusinessApi = {
  searchMatchingBusinesses: async (filters: BusinessFilters): Promise<Business[]> => {
    await delay(500);
    
    let filtered = [...mockBusinesses];
    
    if (filters.type) {
      filtered = filtered.filter(b => b.type === filters.type);
    }
    if (filters.city) {
      filtered = filtered.filter(b => 
        b.address.city.toLowerCase().includes(filters.city!.toLowerCase())
      );
    }
    if (filters.state) {
      filtered = filtered.filter(b => b.address.state === filters.state);
    }
    if (filters.country) {
      filtered = filtered.filter(b => b.address.country === filters.country);
    }
    
    // Exclude user's own business (would be filtered by backend in real app)
    return filtered.slice(0, 20);
  },
};

