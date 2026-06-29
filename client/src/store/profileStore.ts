import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { UserProfile } from "@/types/user";

interface ProfileState {
  activeProfile: UserProfile | null;
  setActiveProfile: (p: UserProfile | null) => void;
  reset: () => void;
}

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      activeProfile: null,
      setActiveProfile: (activeProfile) => set({ activeProfile }),
      reset: () => set({ activeProfile: null }),
    }),
    { name: "netflix-profile" }
  )
);