import type { SaveData } from "@/types/save";

const STORAGE_KEY = "miyoungsi-save-data";

export function useSaveLoad() {
  const save = (data: SaveData) => {
    const raw = localStorage.getItem(STORAGE_KEY);
    const all: SaveData[] = raw ? JSON.parse(raw) : [];
    const filtered = all.filter((d) => d.slotId !== data.slotId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...filtered, data]));
  };

  const load = (slotId: number): SaveData | null => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const all: SaveData[] = JSON.parse(raw);
    return all.find((d) => d.slotId === slotId) ?? null;
  };

  return { save, load };
}
