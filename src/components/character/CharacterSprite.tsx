import Image from "next/image";

/** All 15 character styles sliced from karakter.png at native resolution. */
export const CHARACTER_STYLES = Array.from(
  { length: 15 },
  (_, index) => `/images/character/style-${index + 1}.png`,
);

export const CHARACTER_WIDTH = 382;
export const CHARACTER_HEIGHT = 446;

type CharacterSpriteProps = {
  /** Zero-based style index; wraps around the 15 styles. */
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
