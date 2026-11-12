"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap"

export function RazorFrame({ children }: { children: ReactNode }) {
  const frameRef = useRef<HTMLDivElement>(null)
  const razorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const frame = frameRef.current
    const razor = razorRef.current
    if (!frame || !razor) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    registerGsap()
    const sides = Array.from(frame.querySelectorAll<HTMLElement>("[data-side]"))

    const place = (progress: number) => {
      const width = frame.clientWidth
      const height = frame.clientHeight
      const perimeter = 2 * (width + height)
      const distance = progress * perimeter
      let x = 0
      let y = 0
      if (distance <= width) {
        x = distance
        y = 0
      } else if (distance <= width + height) {
        x = width
        y = distance - width
      } else if (distance <= width * 2 + height) {
        x = width - (distance - width - height)
        y = height
      } else {
        x = 0
        y = height - (distance - width * 2 - height)
      }
      razor.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`

      const top = Math.min(1, progress / 0.25)
      const right = Math.min(1, Math.max(0, (progress - 0.25) / 0.25))
      const bottom = Math.min(1, Math.max(0, (progress - 0.5) / 0.25))
      const left = Math.min(1, Math.max(0, (progress - 0.75) / 0.25))
      const scales = [top, right, bottom, left]
      sides.forEach((side, index) => {
        const scale = scales[index] ?? 0
        side.style.transform = index % 2 === 0 ? `scaleX(${scale})` : `scaleY(${scale})`
      })
    }

    place(0)
    const context = gsap.context(() => {
      ScrollTrigger.create({
        trigger: frame,
        start: "top 75%",
        end: "top 35%",
        scrub: 0.45,
        onUpdate: (self) => place(self.progress),
      })
    }, frame)

    return () => context.revert()
  }, [])

  return (
    <div ref={frameRef} className="relative">
      <span
        data-side
        className="razor-side pointer-events-none absolute top-0 left-0 h-px w-full origin-left bg-gold"
      />
      <span
        data-side
        className="razor-side pointer-events-none absolute top-0 right-0 h-full w-px origin-top bg-gold"
      />
      <span
        data-side
        className="razor-side pointer-events-none absolute right-0 bottom-0 h-px w-full origin-right bg-gold"
      />
      <span
        data-side
        className="razor-side pointer-events-none absolute bottom-0 left-0 h-full w-px origin-bottom bg-gold"
      />
      <div
        ref={razorRef}
        className="pointer-events-none absolute top-0 left-0 z-[1]"
        aria-hidden="true"
      >
        <svg viewBox="0 0 36 16" className="h-4 w-9">
          <path d="M2 10 22 6" stroke="#f2ede4" strokeWidth="1.2" />
          <path d="M20 3h14v6l-9 3z" fill="#b8914a" />
          <circle cx="3" cy="10.5" r="1.4" fill="#b3262e" />
        </svg>
      </div>
      <div className="relative z-0">{children}</div>
    </div>
  )
}
