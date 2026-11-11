type Listener = () => void

let revealed = false
const listeners = new Set<Listener>()

export function revealPage() {
  if (revealed) return
  revealed = true
  listeners.forEach((listener) => listener())
}

export function subscribeReveal(listener: Listener) {
  listeners.add(listener)
  if (revealed) listener()
  return () => {
    listeners.delete(listener)
  }
}
