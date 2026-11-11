"use client"

import { useScrollProgress } from "@/hooks/useScrollProgress"

export function ScrollProgress() {
  const progress = useScrollProgress()

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] bg-paper/10"
      aria-hidden="true"
    >
      <div
        className="h-full origin-left bg-gold"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  )
}
