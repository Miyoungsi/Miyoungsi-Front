interface SystemMenuModalProps {
  onClose: () => void;
}

export default function SystemMenuModal({ onClose }: SystemMenuModalProps) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50">
      <div className="rounded-lg bg-white p-6">
        <button type="button" onClick={onClose}>
          닫기
        </button>
      </div>
    </div>
  );
}
