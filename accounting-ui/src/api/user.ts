import { apiClient } from './client';
import type { User, SignupRequest } from '@/types/auth';
import type { Business } from '@/types/business';
import { mockUsers, mockBusinesses } from './mockData';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const userApi = {
  getProfile: async (): Promise<{ user: User; business: Business }> => {
    await delay(400);
    const user = mockUsers.find(u => u.role === 'USER') || mockUsers[1];
    const business = mockBusinesses.find(b => b.id === user.businessId) || mockBusinesses[0];
    return { user, business };
  },

  updateProfile: async (data: Partial<SignupRequest>): Promise<void> => {
    await delay(500);
    // Mock update
  },
};

