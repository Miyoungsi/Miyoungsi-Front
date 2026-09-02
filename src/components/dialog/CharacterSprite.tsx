import Image from "next/image";

interface CharacterSpriteProps {
  src: string;
  alt: string;
}

export default function CharacterSprite({ src, alt }: CharacterSpriteProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={500}
      height={800}
      className="pointer-events-none select-none"
    />
  );
}
