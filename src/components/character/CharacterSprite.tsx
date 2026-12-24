import Image from "next/image";

/** All character poses, generated at 764x892 and cut out on a transparent background. */
export const CHARACTER_STYLES = Array.from(
  { length: 8 },
  (_, index) => `/images/character/style-${index + 1}.webp`,
);

export const CHARACTER_WIDTH = 764;
export const CHARACTER_HEIGHT = 892;

type CharacterSpriteProps = {
  /** Zero-based style index; wraps around the 8 poses. */
  index?: number;
  alt?: string;
  className?: string;
  preload?: boolean;
  decorative?: boolean;
};

export function CharacterSprite({
  index = 0,
  alt = "",
  className = "",
  preload = false,
  decorative = false,
}: CharacterSpriteProps) {
  return (
    <Image
      src={CHARACTER_STYLES[index % CHARACTER_STYLES.length]}
      alt={decorative ? "" : alt}
      aria-hidden={decorative || undefined}
      width={CHARACTER_WIDTH}
      height={CHARACTER_HEIGHT}
      unoptimized
      preload={preload || undefined}
      draggable={false}
      className={className}
    />
  );
}
