"use client"

import { useEffect, useState } from "react"
import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap"
import {
  getScrollProgress,
  setScrollProgress,
  subscribeScrollProgress,
} from "@/lib/scroll-store"

let owners = 0
let revertTrigger: (() => void) | null = null

function mountTrigger() {
  owners += 1
  if (owners > 1) return

  registerGsap()
  const context = gsap.context(() => {
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        setScrollProgress(self.progress)
      },
    })
  })
  revertTrigger = () => context.revert()

  const refresh = () => ScrollTrigger.refresh()
  if (document.readyState === "complete") {
    refresh()
  } else {
    window.addEventListener("load", refresh, { once: true })
  }
}

function releaseTrigger() {
  owners -= 1
  if (owners > 0) return
  revertTrigger?.()
  revertTrigger = null
  setScrollProgress(0)
}

export function useScrollProgress() {
  const [progress, setProgress] = useState(getScrollProgress)

  useEffect(() => {
    const unsubscribe = subscribeScrollProgress(setProgress)
    mountTrigger()
    return () => {
      unsubscribe()
      releaseTrigger()
    }
  }, [])

  return progress
}
