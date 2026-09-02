interface VoiceButtonProps {
  onPlay: () => void;
}

export default function VoiceButton({ onPlay }: VoiceButtonProps) {
  return (
    <button
      type="button"
      onClick={onPlay}
      className="rounded-full bg-white/20 p-2 text-white hover:bg-white/30"
      aria-label="음성 재생"
    >
      🔊
    </button>
  );
}
