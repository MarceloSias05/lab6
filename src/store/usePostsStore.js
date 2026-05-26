import { create } from 'zustand';

export const usePostsStore = create((set) => ({
  generations: [],
  loading: false,

  addGeneration: (gen) =>
    set((state) => ({ generations: [gen, ...state.generations] })),

  updateGeneration: (id, patch) =>
    set((state) => ({
      generations: state.generations.map((g) =>
        g.id === id ? { ...g, ...patch } : g
      ),
    })),

  removeGeneration: (id) =>
    set((state) => ({
      generations: state.generations.filter((g) => g.id !== id),
    })),

  setLoading: (loading) => set({ loading }),
  clear: () => set({ generations: [] }),
}));
