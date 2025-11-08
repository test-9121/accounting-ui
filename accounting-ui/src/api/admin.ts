import { apiClient } from './client';
import { mockBusinesses, mockUsers } from './mockData';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const adminApi = {
  getDashboardMetrics: async () => {
    await delay(400);
    return {
      totalBusinesses: mockBusinesses.length,
      totalUsers: mockUsers.length,
      activeSubscriptions: Math.floor(mockUsers.length * 0.7),
      expiredSubscriptions: Math.floor(mockUsers.length * 0.1),
    };
  },

  getBusinessTypesDistribution: async () => {
    await delay(300);
    const distribution: Record<string, number> = {};
    mockBusinesses.forEach(b => {
      distribution[b.type] = (distribution[b.type] || 0) + 1;
    });
    return Object.entries(distribution).map(([type, count]) => ({ type, count }));
  },

  getLocationDistribution: async () => {
    await delay(300);
    const distribution: Record<string, number> = {};
    mockBusinesses.forEach(b => {
      const location = `${b.address.city}, ${b.address.state}`;
      distribution[location] = (distribution[location] || 0) + 1;
    });
    return Object.entries(distribution)
      .map(([location, count]) => ({ location, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);
  },

  getServicesDistribution: async () => {
    await delay(300);
    const distribution: Record<string, number> = {};
    mockBusinesses.forEach(b => {
      b.servicesProvided.forEach(s => {
        distribution[s.name] = (distribution[s.name] || 0) + 1;
      });
    });
    return Object.entries(distribution)
      .map(([service, count]) => ({ service, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);
  },

  getNotifications: async () => {
    await delay(300);
    return [
      {
        id: '1',
        message: 'Bulk upload completed: 25 businesses imported',
        type: 'success',
        createdAt: new Date().toISOString(),
      },
      {
        id: '2',
        message: '3 businesses failed validation in bulk upload',
        type: 'error',
        createdAt: new Date(Date.now() - 3600000).toISOString(),
      },
      {
        id: '3',
        message: 'New business registration pending approval',
        type: 'info',
        createdAt: new Date(Date.now() - 7200000).toISOString(),
      },
    ];
  },
};

