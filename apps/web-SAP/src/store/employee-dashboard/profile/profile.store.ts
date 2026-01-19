import { create } from "zustand";
import { api } from "../../api/axios";

interface ProfileState {
  data: any | null;
  loading: boolean;
  fetchProfile: () => Promise<void>;
}

export const useProfileStore = create<ProfileState>((set) => ({
  data: null,
  loading: false,

  fetchProfile: async () => {
    set({ loading: true });
    const res = await api.get("/api/users/me");
    set({ data: res.data.data, loading: false });
  },
}));
