import { cn } from "cn"
import { Label } from "@/components/ui/label"
import type { ReactNode } from "react"

export const fieldControlClass =
  "h-12 w-full rounded-none border border-gold/40 bg-transparent px-3 text-base text-paper outline-none placeholder:text-paper/60 focus-visible:border-gold focus-visible:ring-3 focus-visible:ring-gold/35 aria-invalid:border-barber-soft"

export function Field({
  id,
  label,
  error,
  children,
}: {
  id: string
  label: string
  error?: string
  children: ReactNode
}) {
  return (
    <div className="grid gap-2">
      <Label
        htmlFor={id}
        className="text-[0.68rem] font-medium uppercase tracking-[0.16em] text-gold"
      >
        {label}
      </Label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-sm text-barber-soft">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export function fieldDescribedBy(id: string, error?: string) {
  return error ? `${id}-error` : undefined
}

export function fieldClassName(className?: string) {
  return cn(fieldControlClass, className)
}
