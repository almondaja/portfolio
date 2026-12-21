import { Star } from "lucide-react";

export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div>
      <p className="inline-flex items-center gap-1.5 rounded-full border border-violet/20 bg-white/60 px-3 py-1 font-mono text-[11px] text-violet">
        <Star className="h-3 w-3" aria-hidden="true" /> {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-ink md:text-4xl">{title}</h2>
      {description && <p className="mt-3 max-w-xl leading-relaxed text-ink-soft">{description}</p>}
    </div>
  );
}
