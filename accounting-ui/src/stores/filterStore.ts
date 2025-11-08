import { create } from 'zustand';
import type { BusinessFilters } from '@/types/business';

interface FilterState {
  businessFilters: BusinessFilters;
  setBusinessFilters: (filters: Partial<BusinessFilters>) => void;
  clearBusinessFilters: () => void;
}

export const useFilterStore = create<FilterState>((set) => ({
  businessFilters: {},
  setBusinessFilters: (filters: Partial<BusinessFilters>) =>
    set((state) => ({
      businessFilters: { ...state.businessFilters, ...filters },
    })),
  clearBusinessFilters: () => set({ businessFilters: {} }),
}));

