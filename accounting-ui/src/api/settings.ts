import { apiClient } from './client';

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const settingsApi = {
  getEmailConfig: async () => {
    await delay(300);
    return {
      smtpHost: 'smtp.example.com',
      smtpPort: 587,
      smtpUser: 'admin@example.com',
      smtpPassword: '********',
    };
  },

  updateEmailConfig: async (config: {
    smtpHost: string;
    smtpPort: number;
    smtpUser: string;
    smtpPassword: string;
  }) => {
    await delay(500);
    // Mock update
  },

  testEmail: async (to: string) => {
    await delay(1000);
    // Mock test email
  },

  getSubscriptionPlans: async () => {
    await delay(300);
    return [
      {
        id: 'free',
        name: 'Free',
        price: 0,
        features: ['Basic features', 'Limited businesses'],
      },
      {
        id: 'premium',
        name: 'Premium',
        price: 29.99,
        features: ['All features', 'Unlimited businesses', 'Priority support'],
      },
      {
        id: 'enterprise',
        name: 'Enterprise',
        price: 99.99,
        features: ['All features', 'Custom integrations', 'Dedicated support'],
      },
    ];
  },

  assignSubscription: async (businessId: string, planId: string) => {
    await delay(500);
    // Mock assignment
  },
};

