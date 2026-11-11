import { cn } from "cn"

type Tone = "dark" | "light"

export function SectionHeading({
  index,
  eyebrow,
  title,
  lede,
  tone = "dark",
  id,
}: {
  index: string
  eyebrow: string
  title: string
  lede?: string
  tone?: Tone
  id?: string
}) {
  const onDark = tone === "dark"

  return (
    <div className="max-w-3xl">
      <p
        className={cn(
          "text-[0.68rem] font-medium uppercase tracking-[0.22em]",
          onDark ? "text-gold" : "text-barber",
        )}
      >
        {index} — {eyebrow}
      </p>
      <h2
        id={id}
        className={cn(
          "mt-4 font-serif text-[clamp(2.4rem,5vw,4.4rem)] leading-[0.95] text-balance",
          onDark ? "text-paper" : "text-ink",
        )}
      >
        {title}
      </h2>
      {lede ? (
        <p
          className={cn(
            "mt-5 max-w-xl text-base leading-relaxed",
            onDark ? "text-paper/75" : "text-ink-soft",
          )}
        >
          {lede}
        </p>
      ) : null}
    </div>
  )
}
