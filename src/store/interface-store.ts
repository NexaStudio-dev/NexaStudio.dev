import { create } from "zustand";

type InterfaceState = {
  portalOpen: boolean;
  bootComplete: boolean;
  setPortalOpen: (open: boolean) => void;
  setBootComplete: (complete: boolean) => void;
};

export const useInterfaceStore = create<InterfaceState>((set) => ({
  portalOpen: false,
  bootComplete: false,
  setPortalOpen: (portalOpen) => set({ portalOpen }),
  setBootComplete: (bootComplete) => set({ bootComplete })
}));
