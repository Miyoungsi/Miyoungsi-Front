interface QuickMenuProps {
  onSave: () => void;
  onLoad: () => void;
  onSettings: () => void;
}

export default function QuickMenu({ onSave, onLoad, onSettings }: QuickMenuProps) {
  return (
    <div className="flex gap-2">
      <button type="button" onClick={onSave} className="rounded bg-white/20 px-3 py-1 text-white">
        저장
      </button>
      <button type="button" onClick={onLoad} className="rounded bg-white/20 px-3 py-1 text-white">
        불러오기
      </button>
      <button type="button" onClick={onSettings} className="rounded bg-white/20 px-3 py-1 text-white">
        설정
      </button>
    </div>
  );
}
