import { create } from "zustand";

export const useAuth = create((set) => ({
    token: null,
    username: null,
    login: (token, username) => set({ token, username }),
    logout: () => set({ token: null, username: null }),
}));