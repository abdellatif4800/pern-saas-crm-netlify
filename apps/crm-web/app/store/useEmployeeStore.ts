// ~/store/EmployeeStore.ts
import { create } from 'zustand'


interface EmployeeStore {
  isModalOpen: boolean;

  setModalOpen: (val: boolean) => void;
}

export const useEmployeeStore = create<EmployeeStore>((set) => ({
  isModalOpen: false,
  setModalOpen: (val: boolean) => set({ isModalOpen: val, }),
}))
