"use client"

import { useSyncExternalStore } from "react"
import type Lenis from "lenis"

let current: Lenis | null = null
const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function getSnapshot() {
  return current
}

export function setLenisInstance(instance: Lenis | null) {
  current = instance
  listeners.forEach((listener) => listener())
}

export function getLenisInstance() {
  return current
}

export function useLenis() {
  return useSyncExternalStore(subscribe, getSnapshot, () => null)
}
