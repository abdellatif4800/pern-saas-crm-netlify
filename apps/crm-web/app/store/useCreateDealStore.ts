import { create } from "zustand";

interface CreateDealStore {
  isModalOpen: boolean;
  contactId: string | null;
  contactName: string | null;
  assignedToId?: string | null;

  setModalOpen: (
    val: boolean,
    contactId?: string,
    contactName?: string,
    assignedToId?: string
  ) => void;
}

export const useCreateDealStore = create<CreateDealStore>((set) => ({
  isModalOpen: false,
  contactId: null,
  contactName: null,
  assignedToId: null,

  setModalOpen: (val: boolean, contactId?: string, contactName?: string, assignedToId?: string) =>
    set({
      isModalOpen: val,
      contactId: contactId ?? null,
      contactName: contactName ?? null,
      assignedToId: assignedToId ?? null
    }),
}));
