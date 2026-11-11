import { cn } from "cn"

export function PoleMark({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative overflow-hidden border border-gold/50 bg-charcoal",
        className,
      )}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            "repeating-linear-gradient(135deg, #B3262E 0 8px, #F2EDE4 8px 16px, #0E0E0E 16px 24px)",
        }}
      />
      <div className="absolute inset-x-0 top-0 h-2 bg-charcoal" />
      <div className="absolute inset-x-0 bottom-0 h-2 bg-charcoal" />
    </div>
  )
}
