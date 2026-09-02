import { create } from "zustand";

interface GameState {
  currentLineId: string | null;
  affection: Record<string, number>;
  setCurrentLineId: (lineId: string) => void;
  setAffection: (characterId: string, value: number) => void;
}

export const useGameStore = create<GameState>((set) => ({
  currentLineId: null,
  affection: {},
  setCurrentLineId: (lineId) => set({ currentLineId: lineId }),
  setAffection: (characterId, value) =>
    set((state) => ({
      affection: { ...state.affection, [characterId]: value },
    })),
}));
