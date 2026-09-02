interface ScriptBoxProps {
  speaker: string | null;
  text: string;
}

export default function ScriptBox({ speaker, text }: ScriptBoxProps) {
  return (
    <div className="w-full rounded-lg bg-black/70 p-4 text-white">
      {speaker && <p className="mb-1 font-bold">{speaker}</p>}
      <p>{text}</p>
    </div>
  );
}
