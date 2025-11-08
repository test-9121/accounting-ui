import type { BusinessType, Service } from '@/types/business';

export const BUSINESS_TYPES: BusinessType[] = [
  'Retail',
  'Wholesale',
  'Manufacturing',
  'Service',
  'Technology',
  'Healthcare',
  'Education',
  'Real Estate',
  'Finance',
  'Other',
];

export const SERVICES: Service[] = [
  { id: '1', name: 'Accounting', category: 'Financial', description: 'Bookkeeping and accounting services' },
  { id: '2', name: 'Tax Preparation', category: 'Financial', description: 'Tax filing and preparation' },
  { id: '3', name: 'Auditing', category: 'Financial', description: 'Financial auditing services' },
  { id: '4', name: 'Payroll Management', category: 'HR', description: 'Payroll processing and management' },
  { id: '5', name: 'Financial Consulting', category: 'Consulting', description: 'Financial advisory services' },
  { id: '6', name: 'Inventory Management', category: 'Operations', description: 'Inventory tracking and management' },
  { id: '7', name: 'Invoice Management', category: 'Operations', description: 'Invoice creation and tracking' },
  { id: '8', name: 'GST Filing', category: 'Compliance', description: 'GST return filing' },
  { id: '9', name: 'Business Registration', category: 'Compliance', description: 'Company registration services' },
  { id: '10', name: 'Legal Services', category: 'Legal', description: 'Legal consultation and documentation' },
];

export const COUNTRIES = [
  'United States',
  'India',
  'United Kingdom',
  'Canada',
  'Australia',
  'Germany',
  'France',
  'Japan',
  'China',
  'Brazil',
];

export const US_STATES = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado',
  'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho',
  'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana',
  'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota',
  'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada',
  'New Hampshire', 'New Jersey', 'New Mexico', 'New York',
  'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon',
  'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota',
  'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington',
  'West Virginia', 'Wisconsin', 'Wyoming',
];

export const PAGE_SIZES = [10, 25, 50, 100];

export const DEFAULT_PAGE_SIZE = 25;

