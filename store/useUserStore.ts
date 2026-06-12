"use client";

import { create } from "zustand";
import { Profile } from "@/types";
import { getProfile, saveProfile, clearAllData } from "@/lib/storage";

interface UserState {
  profile: Profile | null;
  hydrated: boolean;
  hydrate: () => void;
  setProfile: (p: Profile) => void;
  logout: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  profile: null,
  hydrated: false,
  hydrate: () => set({ profile: getProfile(), hydrated: true }),
  setProfile: (p) => {
    saveProfile(p);
    set({ profile: p });
  },
  logout: () => {
    clearAllData();
    set({ profile: null });
  },
}));
