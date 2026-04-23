import { create } from "zustand";
import { persist } from "zustand/middleware";

const useUserListStore = create(
  persist(
    (set, get) => ({
      list: [],
      addList: (movie) => set({ list: [...get().list, movie] }),
      removeList: (id) =>
        set({
          list: get().list.filter((m) => m.id !== id),
        }),
    }),
    {
      name: "list-storage",
    },
  ),
);

export default useUserListStore;
