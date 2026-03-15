// ~/store/contactsStore.ts
import { create } from "zustand";

interface ContactsStore {
  isModalOpen: boolean;

  setModalOpen: (val: boolean) => void;
}

export const useContactsStore = create<ContactsStore>((set) => ({
  isModalOpen: false,
  setModalOpen: (val: boolean) => set({ isModalOpen: val }),
}));
