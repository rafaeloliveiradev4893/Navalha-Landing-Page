export function RazorMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#0E0E0E" stroke="#B8914A" strokeWidth="1" />
      <path d="M16 42 44 18" stroke="#F2EDE4" strokeWidth="1.4" />
      <path d="M40 15h12v8l-10 3.5z" fill="#B8914A" />
    </svg>
  )
}
