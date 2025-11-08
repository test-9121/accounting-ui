import type { Business, BusinessType, Service } from '@/types/business';
import type { User } from '@/types/auth';
import { Role } from '@/types/auth';
import { BUSINESS_TYPES, SERVICES, US_STATES, COUNTRIES } from '@/lib/constants';

// Generate random mock data
function randomItem<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function randomItems<T>(array: T[], count: number): T[] {
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

function randomId(): string {
  return Math.random().toString(36).substring(2, 15);
}

function randomDate(start: Date = new Date(2020, 0, 1), end: Date = new Date()): string {
  const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  return date.toISOString();
}

export function generateMockBusinesses(count: number): Business[] {
  const businesses: Business[] = [];
  
  for (let i = 0; i < count; i++) {
    const state = randomItem(US_STATES);
    const city = `City ${Math.floor(Math.random() * 100)}`;
    const country = randomItem(COUNTRIES);
    const type = randomItem(BUSINESS_TYPES);
    const services = randomItems(SERVICES, Math.floor(Math.random() * 5) + 1);
    
    businesses.push({
      id: randomId(),
      name: `${type} Business ${i + 1}`,
      registrationId: `REG-${Math.floor(Math.random() * 100000)}`,
      type: type as BusinessType,
      contactPerson: `Contact Person ${i + 1}`,
      contactEmail: `contact${i + 1}@example.com`,
      contactPhone: `+1${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      address: {
        street: `${Math.floor(Math.random() * 9999)} Main St`,
        city,
        state,
        country,
        postalCode: `${Math.floor(Math.random() * 90000) + 10000}`,
      },
      servicesProvided: services,
      status: Math.random() > 0.2 ? 'Active' : 'Inactive',
      createdAt: randomDate(),
      updatedAt: randomDate(),
    });
  }
  
  return businesses;
}

export function generateMockUsers(count: number): User[] {
  const users: User[] = [];
  
  for (let i = 0; i < count; i++) {
    users.push({
      id: randomId(),
      email: `user${i + 1}@example.com`,
      name: `User ${i + 1}`,
      role: i === 0 ? Role.ADMIN : Role.USER,
      businessId: i > 0 ? randomId() : undefined,
    });
  }
  
  return users;
}

export const mockBusinesses = generateMockBusinesses(150);
export const mockUsers = generateMockUsers(50);

