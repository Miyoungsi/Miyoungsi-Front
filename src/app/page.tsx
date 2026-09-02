import Button from "@/components/common/Button";
import SpeechBubble from "@/components/common/Speechbubble";
export default function TitlePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-[#2a1a20]">
      <h1 className="text-4xl font-bold text-white">미영시</h1>
      <Button>I'm the bone of my sword.</Button>
      <SpeechBubble
  name="성민규"
  message="나는 너무 똑똑해서 머리를 똑똑하고 두드리면 똑똑소리남"
/>
    </main>
  );
}
