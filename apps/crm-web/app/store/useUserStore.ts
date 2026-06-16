// ~/store/useUserStore.ts
import { create } from "zustand";

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  emailVerified: boolean;
  image: string | null;
  createdAt: string;
  updatedAt: string;
  role: "ADMIN" | "EMPLOYEE";
}

interface UserStore {
  isAuth: boolean;
  userData: User | null;
  setUser: (userData: User) => void;
  clearUser: () => void;
}

export const useUserStore = create<UserStore>((set) => ({
  isAuth: false,
  userData: null,
  setUser: (userData) => set({ isAuth: true, userData }),
  clearUser: () => set({ isAuth: false, userData: null }),
}));
