export interface Choice {
  text: string;
  nextLineId: string;
}

export interface ScriptLine {
  id: string;
  characterId: string | null;
  text: string;
  translation?: string;
  voiceFile?: string;
  choices?: Choice[];
}

export interface Character {
  id: string;
  name: string;
  spriteFiles: Record<string, string>;
}
