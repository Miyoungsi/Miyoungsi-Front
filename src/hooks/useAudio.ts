import { useRef } from "react";

export function useAudio() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const play = (src: string, volume = 1) => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
    }
    audioRef.current.src = src;
    audioRef.current.volume = volume;
    audioRef.current.play();
  };

  const stop = () => {
    audioRef.current?.pause();
  };

  return { play, stop };
}
