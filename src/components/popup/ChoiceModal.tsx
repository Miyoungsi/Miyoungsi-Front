import type { Choice } from "@/types/script";

interface ChoiceModalProps {
  choices: Choice[];
  onSelect: (choice: Choice) => void;
}

export default function ChoiceModal({ choices, onSelect }: ChoiceModalProps) {
  return (
    <div className="flex flex-col gap-2 rounded-lg bg-black/80 p-4">
      {choices.map((choice) => (
        <button
          key={choice.nextLineId}
          type="button"
          onClick={() => onSelect(choice)}
          className="rounded bg-white/10 px-4 py-2 text-left text-white hover:bg-white/20"
        >
          {choice.text}
        </button>
      ))}
    </div>
  );
}
