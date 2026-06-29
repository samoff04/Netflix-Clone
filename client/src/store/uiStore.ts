import { create } from "zustand";
import type { OmdbMovie } from "@/types/movie";

interface UIState {
  selectedMovie: OmdbMovie | null;
  isModalOpen: boolean;
  openModal: (m: OmdbMovie) => void;
  closeModal: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  selectedMovie: null,
  isModalOpen: false,
  openModal: (selectedMovie) => set({ selectedMovie, isModalOpen: true }),
  closeModal: () => set({ selectedMovie: null, isModalOpen: false }),
}));