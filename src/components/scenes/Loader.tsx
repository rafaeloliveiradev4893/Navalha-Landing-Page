"use client"

import { useEffect, useRef, useState } from "react"
import { gsap, registerGsap } from "@/lib/gsap"
import { motion } from "@/lib/constants"
import { revealPage } from "@/lib/loader"
import { getLenisInstance } from "@/hooks/useLenis"

function RazorGlyph({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 86 28" className={className} aria-hidden="true">
      <path d="M4 16.5 58 8" stroke="#F2EDE4" strokeWidth="1.4" fill="none" />
      <path d="M54 5.5h26v9.2l-16 4.2z" fill="#B8914A" />
      <circle cx="6" cy="17.5" r="2.2" fill="#B3262E" />
    </svg>
  )
}

export function Loader() {
  const rootRef = useRef<HTMLDivElement>(null)
  const topRef = useRef<HTMLDivElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const razorRef = useRef<HTMLDivElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced) {
      revealPage()
      return
    }

    registerGsap()
    let target = 0.08
    let current = 0
    let frame = 0
    let opened = false
    const bar = barRef.current

    const paint = (value: number) => {
      const amount = Math.max(0, Math.min(1, value))
      if (lineRef.current) lineRef.current.style.transform = `scaleX(${amount})`
      if (razorRef.current) razorRef.current.style.left = `${amount * 100}%`
      if (bar) {
        bar.setAttribute("aria-valuenow", String(Math.round(amount * 100)))
      }
    }

    const tick = () => {
      current += (target - current) * 0.09
      paint(current)
      if (!opened && target >= 1 && current > 0.985) {
        opened = true
        open()
        return
      }
      frame = requestAnimationFrame(tick)
    }

    const bump = (value: number) => {
      target = Math.max(target, value)
    }

    let revertTimeline = () => {}
    let alive = true

    const open = () => {
      cancelAnimationFrame(frame)
      paint(1)
      revealPage()
      document.documentElement.classList.remove("is-loading")
      getLenisInstance()?.start()
      const ctx = gsap.context(() => {
        gsap
          .timeline({
            onComplete: () => {
              if (alive) setHidden(true)
            },
          })
          .to(razorRef.current, { autoAlpha: 0, duration: 0.25 }, 0)
          .to(
            topRef.current,
            {
              clipPath: "inset(0% 0% 100% 0%)",
              duration: motion.hero.revealDuration,
              ease: motion.hero.revealEase,
            },
            0,
          )
          .to(
            bottomRef.current,
            {
              clipPath: "inset(100% 0% 0% 0%)",
              duration: motion.hero.revealDuration,
              ease: motion.hero.revealEase,
            },
            0,
          )
      }, root)
      revertTimeline = () => ctx.revert()
    }

    document.documentElement.classList.add("is-loading")
    paint(current)
    frame = requestAnimationFrame(tick)

    const heroImage = new Image()
    heroImage.src = "/images/interior.jpg"
    const imageTask = heroImage.decode?.() ?? Promise.resolve()
    void imageTask.then(
      () => bump(0.82),
      () => bump(0.82),
    )
    void document.fonts.ready.then(() => bump(0.55))
    const cap = window.setTimeout(() => bump(1), motion.hero.loaderCapMs)
    void Promise.allSettled([document.fonts.ready, imageTask]).then(() => bump(1))

    return () => {
      alive = false
      cancelAnimationFrame(frame)
      window.clearTimeout(cap)
      document.documentElement.classList.remove("is-loading")
      getLenisInstance()?.start()
      if (!opened) revertTimeline()
    }
  }, [])

  if (hidden) return null

  return (
    <div ref={rootRef} className="loader fixed inset-0 z-[80]" aria-hidden={hidden}>
      <div
        ref={topRef}
        className="absolute inset-0 bg-charcoal"
        style={{ clipPath: "inset(0% 0% 50% 0%)" }}
      />
      <div
        ref={bottomRef}
        className="absolute inset-0 bg-charcoal"
        style={{ clipPath: "inset(50% 0% 0% 0%)" }}
      />
      <div className="absolute inset-x-0 top-1/2 z-[1] -translate-y-1/2">
        <div
          ref={barRef}
          role="progressbar"
          aria-label="Carregando a Navalha & Co."
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={0}
          className="relative mx-[8vw] h-px"
        >
          <div className="absolute inset-0 bg-paper/15" />
          <div
            ref={lineRef}
            className="absolute inset-y-0 left-0 w-full origin-left bg-gold"
            style={{ transform: "scaleX(0.08)" }}
          />
          <div
            ref={razorRef}
            className="absolute top-1/2 w-20 -translate-x-1/2 -translate-y-1/2"
            style={{ left: "8%" }}
          >
            <RazorGlyph className="h-7 w-20" />
          </div>
        </div>
      </div>
    </div>
  )
}
