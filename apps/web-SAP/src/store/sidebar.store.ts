import { create } from "zustand";

interface SidebarState {
	isOpen: boolean;
	isExpanded: boolean;
	toggle: () => void;
	toggleExpand: () => void;
	close: () => void;
}

export const useSidebarStore = create<SidebarState>((set) => ({
	isOpen: false,
	isExpanded: false,

	toggle: () => set((state) => ({ isOpen: !state.isOpen })),

	toggleExpand: () => set((state) => ({ isExpanded: !state.isExpanded })),

	close: () => set({ isOpen: false }),
}));
