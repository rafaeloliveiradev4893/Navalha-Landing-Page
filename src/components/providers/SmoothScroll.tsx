"use client"

import { useEffect, type ReactNode } from "react"
import Lenis from "lenis"
import { motion } from "@/lib/constants"
import { registerGsap, gsap, ScrollTrigger } from "@/lib/gsap"
import { useReducedMotion } from "@/hooks/useReducedMotion"
import { setLenisInstance } from "@/hooks/useLenis"

export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion()

  useEffect(() => {
    document.documentElement.dataset.motion = reduced ? "reduced" : "full"
  }, [reduced])

  useEffect(() => {
    registerGsap()

    const instance = new Lenis({
      lerp: motion.lenis.lerp,
      wheelMultiplier: motion.lenis.wheelMultiplier,
      touchMultiplier: motion.lenis.touchMultiplier,
      anchors: { offset: motion.lenis.anchorOffset },
      autoRaf: false,
      allowNestedScroll: true,
      respectReducedMotion: true,
    })

    instance.on("scroll", ScrollTrigger.update)

    const onTick = (time: number) => {
      instance.raf(time * 1000)
    }
    gsap.ticker.add(onTick)
    gsap.ticker.lagSmoothing(0)
    setLenisInstance(instance)
    if (document.documentElement.classList.contains("is-loading")) instance.stop()
    ScrollTrigger.refresh()

    return () => {
      gsap.ticker.remove(onTick)
      instance.destroy()
      setLenisInstance(null)
    }
  }, [])

  return children
}
