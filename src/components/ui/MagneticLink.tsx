"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { gsap } from "@/lib/gsap"
import { motion } from "@/lib/constants"
import { cn } from "cn"

export function MagneticLink({
  href,
  className,
  children,
}: {
  href: string
  className?: string
  children: ReactNode
}) {
  const boundsRef = useRef<HTMLSpanElement>(null)
  const linkRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    const bounds = boundsRef.current
    const link = linkRef.current
    if (!bounds || !link) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const fine = window.matchMedia("(pointer: fine)").matches
    if (reduced || !fine) return

    const xTo = gsap.quickTo(link, "x", { duration: 0.45, ease: "power3.out" })
    const yTo = gsap.quickTo(link, "y", { duration: 0.45, ease: "power3.out" })

    const onMove = (event: PointerEvent) => {
      const rect = bounds.getBoundingClientRect()
      const dx = event.clientX - (rect.left + rect.width / 2)
      const dy = event.clientY - (rect.top + rect.height / 2)
      const distance = Math.hypot(dx, dy)
      if (distance > motion.hero.magneticRadius) {
        xTo(0)
        yTo(0)
        return
      }
      xTo(dx * motion.hero.magneticStrength)
      yTo(dy * motion.hero.magneticStrength)
    }

    const onLeave = () => {
      xTo(0)
      yTo(0)
    }

    window.addEventListener("pointermove", onMove)
    bounds.addEventListener("pointerleave", onLeave)

    return () => {
      window.removeEventListener("pointermove", onMove)
      bounds.removeEventListener("pointerleave", onLeave)
      gsap.killTweensOf(link)
      gsap.set(link, { x: 0, y: 0 })
    }
  }, [])

  return (
    <span ref={boundsRef} className="inline-flex">
      <a ref={linkRef} href={href} className={cn("will-change-transform", className)}>
        {children}
      </a>
    </span>
  )
}
