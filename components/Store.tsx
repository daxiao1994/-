
import { create } from 'zustand';
import { TreeState } from '../types';

interface AppState {
  state: TreeState;
  setState: (state: TreeState) => void;
  toggleState: () => void;
}

export const useStore = create<AppState>((set) => ({
  state: TreeState.SCATTERED,
  setState: (state) => set({ state }),
  toggleState: () => set((s) => ({ 
    state: s.state === TreeState.SCATTERED ? TreeState.TREE_SHAPE : TreeState.SCATTERED 
  })),
}));
