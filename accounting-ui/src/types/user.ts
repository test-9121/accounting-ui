import { Business } from './business';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  business: Business;
  subscriptionStatus: SubscriptionStatus;
  subscriptionExpiry?: string;
}

export type SubscriptionStatus = 'Free' | 'Premium' | 'Enterprise' | 'Expired';

export interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  features: string[];
  duration: number; // in months
}

