type Listener = (value: number) => void

let progress = 0
const listeners = new Set<Listener>()

export function getScrollProgress() {
  return progress
}

export function setScrollProgress(value: number) {
  progress = value
  listeners.forEach((listener) => listener(value))
}

export function subscribeScrollProgress(listener: Listener) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}
