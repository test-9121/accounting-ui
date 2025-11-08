import { apiClient } from './client';
import type { LoginRequest, LoginResponse, SignupRequest, User } from '@/types/auth';
import { Role } from '@/types/auth';
import { mockUsers, generateMockBusinesses } from './mockData';
import type { Business } from '@/types/business';

// Mock delay function
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const authApi = {
  login: async (data: LoginRequest): Promise<LoginResponse> => {
    await delay(500);
    
    // Mock login - in real app, this would call the backend
    const mockUser = mockUsers.find(u => u.email === data.email) || {
      id: '1',
      email: data.email,
      name: 'Test User',
      role: Role.USER,
      businessId: '1',
    };
    
    return {
      accessToken: `mock-access-token-${Date.now()}`,
      refreshToken: `mock-refresh-token-${Date.now()}`,
      user: mockUser,
    };
  },

  signup: async (data: SignupRequest): Promise<LoginResponse> => {
    await delay(800);
    
    const newUser: User = {
      id: `user-${Date.now()}`,
      email: data.email,
      name: data.name,
      role: Role.USER,
      businessId: `business-${Date.now()}`,
    };
    
    return {
      accessToken: `mock-access-token-${Date.now()}`,
      refreshToken: `mock-refresh-token-${Date.now()}`,
      user: newUser,
    };
  },

  logout: async (): Promise<void> => {
    await delay(200);
    // In real app, this would invalidate tokens on backend
  },

  refreshToken: async (refreshToken: string): Promise<{ accessToken: string }> => {
    await delay(300);
    return {
      accessToken: `mock-access-token-${Date.now()}`,
    };
  },

  getCurrentUser: async (): Promise<User> => {
    await delay(300);
    return mockUsers[0];
  },
};

