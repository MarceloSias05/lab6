import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useBusinessStore = create(
  persist(
    (set) => ({
      name: '',
      industry: null,
      platform: null,
      tone: null,
      objective: null,
      audience: '',
      setupComplete: false,

      setField: (field, value) => set({ [field]: value }),
      setSetup: (data) => set({ ...data, setupComplete: true }),
      reset: () =>
        set({
          name: '',
          industry: null,
          platform: null,
          tone: null,
          objective: null,
          audience: '',
          setupComplete: false,
        }),
    }),
    { name: 'contentboost-business' }
  )
);
