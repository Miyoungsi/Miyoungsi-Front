import { create } from "zustand";

interface AudioState {
  bgmVolume: number;
  seVolume: number;
  voiceVolume: number;
  isPlaying: boolean;
  setBgmVolume: (value: number) => void;
  setSeVolume: (value: number) => void;
  setVoiceVolume: (value: number) => void;
  setIsPlaying: (value: boolean) => void;
}

export const useAudioStore = create<AudioState>((set) => ({
  bgmVolume: 0.5,
  seVolume: 0.5,
  voiceVolume: 0.5,
  isPlaying: false,
  setBgmVolume: (value) => set({ bgmVolume: value }),
  setSeVolume: (value) => set({ seVolume: value }),
  setVoiceVolume: (value) => set({ voiceVolume: value }),
  setIsPlaying: (value) => set({ isPlaying: value }),
}));
