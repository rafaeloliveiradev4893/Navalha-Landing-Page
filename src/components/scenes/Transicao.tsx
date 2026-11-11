"use client"

import { useEffect, useRef, useState, useSyncExternalStore } from "react"
import dynamic from "next/dynamic"
import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap"
import { motion } from "@/lib/constants"
import { clipperMotion } from "@/components/three/clipper-motion"

const ClipperStage = dynamic(() => import("@/components/three/ClipperStage"), {
  ssr: false,
})

const HAIRS = Array.from({ length: 18 }, (_, index) => ({
  id: index,
  x: 8 + ((index * 47) % 84),
  birth: (index % 10) / 12,
  tilt: ((index * 29) % 46) - 23,
  length: 9 + (index % 4) * 4,
}))

function subscribeWebgl(onChange: () => void) {
  const desktop = window.matchMedia("(min-width: 768px)")
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
  desktop.addEventListener("change", onChange)
  reduced.addEventListener("change", onChange)
  return () => {
    desktop.removeEventListener("change", onChange)
    reduced.removeEventListener("change", onChange)
  }
}

function readWebgl() {
  return (
    window.matchMedia("(min-width: 768px)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

function useWebglClipper() {
  return useSyncExternalStore(subscribeWebgl, readWebgl, () => false)
}

function SvgClipper() {
  return (
    <svg viewBox="0 0 80 120" className="h-full w-auto" aria-hidden="true">
      <rect x="22" y="8" width="36" height="48" rx="16" fill="#1c1c1c" />
      <rect x="18" y="50" width="44" height="22" rx="3" fill="#b8914a" />
      <rect x="12" y="74" width="56" height="8" fill="#8e969e" />
      {Array.from({ length: 8 }, (_, index) => (
        <rect key={index} x={16 + index * 6.4} y="82" width="3" height="8" fill="#d5d9de" />
      ))}
      <rect x="52" y="28" width="10" height="6" rx="2" fill="#b8914a" />
    </svg>
  )
}

export function Transicao() {
  const zoneRef = useRef<HTMLElement>(null)
  const maskRef = useRef<HTMLDivElement>(null)
  const rigRef = useRef<HTMLDivElement>(null)
  const hairRef = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  const webgl = useWebglClipper()

  useEffect(() => {
    const zone = zoneRef.current
    if (!zone) return
    const observer = new IntersectionObserver(
      ([entry]) => setNear(entry?.isIntersecting ?? false),
      { rootMargin: "180px" },
    )
    observer.observe(zone)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const zone = zoneRef.current
    const mask = maskRef.current
    const rig = rigRef.current
    const hairLayer = hairRef.current
    if (!zone || !mask || !rig || !hairLayer) return

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced) return

    registerGsap()
    const hairs = Array.from(hairLayer.querySelectorAll<HTMLElement>("[data-hair]"))

    const apply = (progress: number) => {
      const revealEnd = 0.86
      const eased = Math.min(1, progress / revealEnd)
      const machine = rig.querySelector<HTMLElement>("[data-machine]")
      const machineHeight = machine?.offsetHeight ?? 150
      const view = window.innerHeight || 1
      const start = Math.min(0.46, (96 + machineHeight) / view)
      const cut = start + eased * (1.06 - start)
      const opened = Math.min(cut, 1)
      mask.style.clipPath = `inset(${opened * 100}% 0 0 0)`
      rig.style.top = `${cut * 100}%`
      clipperMotion.progress = progress

      const mobile = window.matchMedia("(max-width: 767px)").matches
      const count = mobile ? 6 : hairs.length
      hairs.forEach((node, index) => {
        const spec = HAIRS[index]
        if (!spec || index >= count || progress < spec.birth) {
          node.style.opacity = "0"
          return
        }
        const fall = (progress - spec.birth) / 0.32
        if (fall >= 1) {
          node.style.opacity = "0"
          return
        }
        node.style.opacity = String(0.95 * (1 - fall))
        node.style.top = `calc(${cut * 100}% + ${10 + fall * 70}px)`
        node.style.left = `${spec.x}%`
      })
    }

    apply(0)

    const context = gsap.context(() => {
      ScrollTrigger.create({
        trigger: zone,
        start: "top top",
        end: "bottom bottom",
        scrub: motion.scrub.clipper,
        onUpdate: (self) => apply(self.progress),
      })
    }, zone)

    return () => {
      context.revert()
      clipperMotion.progress = 0
    }
  }, [])

  return (
    <section
      ref={zoneRef}
      className="shave-zone relative h-[165vh] bg-paper md:h-[200vh]"
      aria-label="A máquina abre a casa"
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="absolute inset-0 flex items-start justify-center px-6 pt-[16vh] md:pt-[18vh]">
          <p
            aria-hidden="true"
            className="max-w-3xl text-center font-serif text-[clamp(2.5rem,6vw,5.4rem)] leading-[0.95] text-balance text-ink italic"
          >
            “A navalha não apressa.
            <span className="mt-2 block">Ela acerta.”</span>
          </p>
        </div>

        <div
          ref={maskRef}
          className="absolute inset-0 bg-charcoal"
          style={{ clipPath: "inset(0% 0 0 0)" }}
        />

        <div ref={hairRef} className="pointer-events-none absolute inset-0" aria-hidden="true">
          {HAIRS.map((hair) => (
            <span
              key={hair.id}
              data-hair
              className="absolute top-0 w-[2px] rounded-full bg-[#f3e6cf] opacity-0"
              style={{ height: hair.length + 8, transform: `rotate(${hair.tilt}deg)` }}
            />
          ))}
        </div>

        <div ref={rigRef} className="pointer-events-none absolute inset-x-0 top-[10%]">
          <div className="absolute inset-x-0 top-0 h-px bg-gold/80" />
          <div
            data-machine
            className="absolute top-0 left-1/2 h-44 w-32 -translate-x-1/2 -translate-y-full md:h-52 md:w-36"
          >
            {webgl && near ? (
              <ClipperStage active={near} />
            ) : (
              <div className="flex h-full items-end justify-center">
                <SvgClipper />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
