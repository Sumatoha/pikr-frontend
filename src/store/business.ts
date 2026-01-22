import { create } from 'zustand';
import type { Business } from '@/types';
import { api } from '@/lib/api';

interface BusinessState {
  businesses: Business[];
  currentBusiness: Business | null;
  isLoading: boolean;
  error: string | null;

  fetchBusinesses: () => Promise<void>;
  fetchBusiness: (id: string) => Promise<void>;
  createBusiness: (data: {
    name: string;
    slug: string;
    category: string;
    description?: string;
    address?: string;
    city?: string;
  }) => Promise<{ success: boolean; error?: string; business?: Business }>;
  updateBusiness: (
    id: string,
    data: Partial<Business>
  ) => Promise<{ success: boolean; error?: string }>;
  deleteBusiness: (id: string) => Promise<{ success: boolean; error?: string }>;
  setCurrentBusiness: (business: Business | null) => void;
  clearError: () => void;
}

export const useBusinessStore = create<BusinessState>((set, get) => ({
  businesses: [],
  currentBusiness: null,
  isLoading: false,
  error: null,

  fetchBusinesses: async () => {
    set({ isLoading: true, error: null });
    const response = await api.getBusinesses();

    if (response.success && response.data) {
      set({ businesses: response.data, isLoading: false });
    } else {
      set({ error: response.error, isLoading: false });
    }
  },

  fetchBusiness: async (id: string) => {
    set({ isLoading: true, error: null });
    const response = await api.getBusiness(id);

    if (response.success && response.data) {
      set({ currentBusiness: response.data, isLoading: false });
    } else {
      set({ error: response.error, isLoading: false });
    }
  },

  createBusiness: async (data) => {
    set({ isLoading: true, error: null });
    const response = await api.createBusiness(data as any);

    if (response.success && response.data) {
      set((state) => ({
        businesses: [...state.businesses, response.data!],
        isLoading: false,
      }));
      return { success: true, business: response.data };
    }

    set({ error: response.error, isLoading: false });
    return { success: false, error: response.error };
  },

  updateBusiness: async (id, data) => {
    set({ isLoading: true, error: null });
    const response = await api.updateBusiness(id, data);

    if (response.success && response.data) {
      set((state) => ({
        businesses: state.businesses.map((b) =>
          b.id === id ? response.data! : b
        ),
        currentBusiness:
          state.currentBusiness?.id === id
            ? response.data!
            : state.currentBusiness,
        isLoading: false,
      }));
      return { success: true };
    }

    set({ error: response.error, isLoading: false });
    return { success: false, error: response.error };
  },

  deleteBusiness: async (id) => {
    set({ isLoading: true, error: null });
    const response = await api.deleteBusiness(id);

    if (response.success) {
      set((state) => ({
        businesses: state.businesses.filter((b) => b.id !== id),
        currentBusiness:
          state.currentBusiness?.id === id ? null : state.currentBusiness,
        isLoading: false,
      }));
      return { success: true };
    }

    set({ error: response.error, isLoading: false });
    return { success: false, error: response.error };
  },

  setCurrentBusiness: (business) => {
    set({ currentBusiness: business });
  },

  clearError: () => {
    set({ error: null });
  },
}));
