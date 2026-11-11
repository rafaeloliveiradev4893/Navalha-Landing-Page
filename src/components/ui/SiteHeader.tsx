"use client"

import { Menu, X } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { Button, buttonVariants } from "@/components/ui/button"
import { nav, site } from "@/lib/site"
import { useLenis } from "@/hooks/useLenis"
import { useMediaQuery } from "@/hooks/useMediaQuery"
import { cn } from "cn"

export function SiteHeader() {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const lenis = useLenis()
  const [open, setOpen] = useState(false)
  const isDesktop = useMediaQuery("(min-width: 1024px)")

  useEffect(() => {
    if (isDesktop) dialogRef.current?.close()
  }, [isDesktop])

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open)
    return () => document.documentElement.classList.remove("menu-open")
  }, [open])

  function openMenu() {
    const dialog = dialogRef.current
    if (!dialog || dialog.open) return
    lenis?.stop()
    dialog.showModal()
    setOpen(true)
  }

  const menu = (
    <dialog
      id="menu-principal"
      ref={dialogRef}
      className="nav-dialog"
      aria-label="Menu"
      onClose={() => {
        setOpen(false)
        lenis?.start()
      }}
    >
      <div className="flex items-center justify-between px-6 py-5">
        <p className="font-serif text-xl">
          Navalha <span className="italic text-gold">& Co.</span>
        </p>
        <Button
          type="button"
          size="touch"
          variant="line"
          aria-label="Fechar menu"
          onClick={() => dialogRef.current?.close()}
        >
          <X />
        </Button>
      </div>
      <nav aria-label="Seções" className="flex flex-1 flex-col justify-center gap-5 px-6 pb-10">
        {nav.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="font-serif text-5xl leading-none text-paper hover:text-gold"
            onClick={() => dialogRef.current?.close()}
          >
            {item.label}
          </a>
        ))}
        <p className="mt-8 max-w-xs text-sm leading-relaxed text-paper/70">
          {site.address.street}
          <br />
          {site.address.neighborhood}, {site.address.city}
        </p>
      </nav>
    </dialog>
  )

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-gold/25 bg-charcoal/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-4 px-5 md:h-[4.5rem] md:px-10">
        <a href="#conteudo" className="font-serif text-xl tracking-tight text-paper">
          Navalha <span className="italic text-gold">& Co.</span>
          <span className="sr-only">, início</span>
        </a>

        <nav aria-label="Seções" className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[0.68rem] font-medium uppercase tracking-[0.16em] text-paper/75 hover:text-gold"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden lg:block">
            <a href="#agenda" className={cn(buttonVariants({ size: "cta" }))}>
              Agendar
            </a>
          </div>
          <div className="lg:hidden">
            <Button
              type="button"
              size="touch"
              variant="line"
              aria-haspopup="dialog"
              aria-controls="menu-principal"
              aria-expanded={open}
              aria-label="Abrir menu"
              onClick={openMenu}
            >
              <Menu />
            </Button>
          </div>
        </div>
      </div>
      </header>
      {menu}
    </>
  )
}
